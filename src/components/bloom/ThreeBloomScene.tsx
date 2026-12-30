import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeBloomSceneProps {
  /** Primary petal color hex (e.g. '#A3143A') */
  primaryColor: string;
  /** Secondary highlight/sheen color hex */
  accentColor: string;
  /** Satin ribbon color hex */
  ribbonColor: string;
  /** 0 = tight bud, 1 = full radiant bloom */
  bloomProgress: number;
  /** Normalized mouse offset (-0.5 to 0.5) */
  mouseX?: number;
  mouseY?: number;
  /** Show full centerpiece 3D blooming flower (true) or ambient 3D ribbon + orbiting petals only (false) */
  showCenterFlower?: boolean;
  /** Trigger pulse counter (increment to burst petals outward) */
  pulseKey?: number;
  className?: string;
}

/**
 * Generates a realistic cupped, gently recurved 3D botanical petal BufferGeometry
 */
function createPetalGeometry(width = 0.65, length = 1.25): THREE.BufferGeometry {
  const segW = 10;
  const segL = 14;
  const geo = new THREE.PlaneGeometry(width, length, segW, segL);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // -width/2 .. +width/2
    const y = pos.getY(i); // -length/2 .. +length/2

    // Normalize u (-1..1 across width), v (0..1 from base to tip)
    const u = x / (width / 2);
    const v = (y + length / 2) / length;

    // Organic teardrop / rose petal silhouette tapering at base & softly rounded at tip
    const widthProfile = Math.sin(Math.pow(v, 0.72) * Math.PI) * (0.35 + 0.65 * Math.sin(v * Math.PI * 0.85));
    const shapedX = u * (width / 2) * Math.max(0.08, widthProfile);

    // Natural transverse cupping + longitudinal arch + subtle recurved tip
    const cupZ = (1 - u * u) * 0.16 * Math.sin(v * Math.PI);
    const archZ = Math.sin(v * Math.PI * 0.85) * 0.22 - Math.pow(v, 3.2) * 0.26;
    const rippleZ = Math.sin(u * Math.PI * 2) * 0.015 * v;

    // Shift pivot to base of petal (y = 0 at stem attachment)
    pos.setXYZ(i, shapedX, v * length, cupZ + archZ + rippleZ);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a flat 3D satin ribbon strip mesh along a CatmullRomCurve3
 */
function createRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments = 140,
  ribbonWidth = 0.16
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const normal = frames.normals[i];
    const binormal = frames.binormals[i];

    // Gentle twist along the silk ribbon for realistic light catching
    const twist = t * Math.PI * 2.5;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);
    const side = new THREE.Vector3()
      .addScaledVector(normal, cosT)
      .addScaledVector(binormal, sinT)
      .normalize();

    // Taper width softly at both ends
    const taper = Math.sin(t * Math.PI) * 0.75 + 0.25;
    const halfW = (ribbonWidth * taper) / 2;

    const pLeft = pt.clone().addScaledVector(side, -halfW);
    const pRight = pt.clone().addScaledVector(side, halfW);

    positions.push(pLeft.x, pLeft.y, pLeft.z, pRight.x, pRight.y, pRight.z);
    uvs.push(t, 0, t, 1);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export const ThreeBloomScene: React.FC<ThreeBloomSceneProps> = ({
  primaryColor,
  accentColor,
  ribbonColor,
  bloomProgress,
  mouseX = 0,
  mouseY = 0,
  showCenterFlower = true,
  pulseKey = 0,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    primaryColor: new THREE.Color(primaryColor),
    accentColor: new THREE.Color(accentColor),
    ribbonColor: new THREE.Color(ribbonColor),
    bloomProgress,
    mouseX,
    mouseY,
    showCenterFlower,
    pulseEnergy: 0,
  });

  // Sync React props smoothly into animation loop ref
  useEffect(() => {
    stateRef.current.primaryColor.set(primaryColor);
    stateRef.current.accentColor.set(accentColor);
    stateRef.current.ribbonColor.set(ribbonColor);
    stateRef.current.bloomProgress = bloomProgress;
    stateRef.current.mouseX = mouseX;
    stateRef.current.mouseY = mouseY;
    stateRef.current.showCenterFlower = showCenterFlower;
  }, [primaryColor, accentColor, ribbonColor, bloomProgress, mouseX, mouseY, showCenterFlower]);

  // Trigger radial burst pulse when pulseKey increments
  useEffect(() => {
    if (pulseKey > 0) {
      stateRef.current.pulseEnergy = 1.0;
    }
  }, [pulseKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 7.2);

    // High-Quality Renderer with ACES Filmic Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Studio 3-Point Cinema Lighting
    const hemiLight = new THREE.HemisphereLight(0xfff9f0, 0x2c1a20, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.2);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(stateRef.current.accentColor.getHex(), 4.5, 18);
    rimLight.position.set(-4.2, 2.5, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(stateRef.current.ribbonColor.getHex(), 2.8, 16);
    fillLight.position.set(3.8, -2.5, 3.2);
    scene.add(fillLight);

    // ─── 1. SCULPTED 3D BLOOMING COUTURE FLOWER ───
    const flowerGroup = new THREE.Group();
    scene.add(flowerGroup);

    const petalMat = new THREE.MeshPhysicalMaterial({
      color: stateRef.current.primaryColor.clone(),
      roughness: 0.42,
      metalness: 0.02,
      sheen: 1.0,
      sheenRoughness: 0.32,
      sheenColor: stateRef.current.accentColor.clone(),
      clearcoat: 0.14,
      clearcoatRoughness: 0.4,
      side: THREE.DoubleSide,
    });

    const innerPetalMat = new THREE.MeshPhysicalMaterial({
      color: stateRef.current.primaryColor.clone().lerp(stateRef.current.accentColor, 0.35),
      roughness: 0.38,
      metalness: 0.03,
      sheen: 1.0,
      sheenRoughness: 0.25,
      sheenColor: new THREE.Color('#FFFFFF'),
      side: THREE.DoubleSide,
    });

    // Golden Stamen Core
    const coreGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E5B85C'),
      emissive: new THREE.Color('#6B460A'),
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    flowerGroup.add(coreMesh);

    // Build 4 concentric blooming petal rings (36 petals total)
    interface PetalRig {
      pivot: THREE.Group;
      ringIndex: number;
      baseAngle: number;
      closedTilt: number;
      openTilt: number;
      phase: number;
    }
    const petalRigs: PetalRig[] = [];
    const ringConfigs = [
      { count: 6, width: 0.48, length: 0.88, radius: 0.12, closed: 0.18, open: 0.65, y: 0.06, mat: innerPetalMat },
      { count: 8, width: 0.62, length: 1.15, radius: 0.19, closed: 0.28, open: 0.98, y: 0.02, mat: innerPetalMat },
      { count: 10, width: 0.78, length: 1.42, radius: 0.25, closed: 0.38, open: 1.24, y: -0.02, mat: petalMat },
      { count: 12, width: 0.92, length: 1.62, radius: 0.3, closed: 0.48, open: 1.46, y: -0.06, mat: petalMat },
    ];

    const petalGeos: THREE.BufferGeometry[] = [];
    ringConfigs.forEach((cfg, rIdx) => {
      const geo = createPetalGeometry(cfg.width, cfg.length);
      petalGeos.push(geo);

      for (let i = 0; i < cfg.count; i++) {
        const angle = (i / cfg.count) * Math.PI * 2 + rIdx * 0.42;
        const holder = new THREE.Group();
        holder.rotation.y = angle;

        const pivot = new THREE.Group();
        pivot.position.set(0, cfg.y, cfg.radius);
        pivot.rotation.x = cfg.open;

        const mesh = new THREE.Mesh(geo, cfg.mat);
        pivot.add(mesh);
        holder.add(pivot);
        flowerGroup.add(holder);

        petalRigs.push({
          pivot,
          ringIndex: rIdx,
          baseAngle: angle,
          closedTilt: cfg.closed,
          openTilt: cfg.open,
          phase: i * 0.7 + rIdx * 1.1,
        });
      }
    });

    // Slight forward tilt so the viewer looks into the blooming chalice
    flowerGroup.rotation.x = 0.62;

    // ─── 2. 3D FLOWING SATIN SILK RIBBON ───
    const ribbonPoints = [
      new THREE.Vector3(-4.2, -1.6, -1.2),
      new THREE.Vector3(-2.3, -0.4, 1.4),
      new THREE.Vector3(-0.6, 1.5, 1.9),
      new THREE.Vector3(1.5, 1.2, -0.8),
      new THREE.Vector3(2.4, -0.7, 1.5),
      new THREE.Vector3(0.4, -1.9, 1.7),
      new THREE.Vector3(-1.8, -0.8, -1.4),
      new THREE.Vector3(3.8, 0.9, -1.0),
    ];
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);
    const ribbonGeo = createRibbonGeometry(ribbonCurve, 160, 0.22);
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: stateRef.current.ribbonColor.clone(),
      roughness: 0.22,
      metalness: 0.14,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      sheen: 1.0,
      sheenRoughness: 0.25,
      sheenColor: new THREE.Color('#FFFFFF'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    scene.add(ribbonMesh);

    // ─── 3. 3D ORBITING SCULPTED PETALS ───
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const floatPetalGeo = createPetalGeometry(0.24, 0.42);
    const floatPetalMat = new THREE.MeshPhysicalMaterial({
      color: stateRef.current.accentColor.clone(),
      roughness: 0.4,
      sheen: 0.9,
      sheenColor: new THREE.Color('#FFFFFF'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.86,
    });

    interface OrbitPetal {
      mesh: THREE.Mesh;
      radius: number;
      angle: number;
      speed: number;
      yBase: number;
      yAmp: number;
      rotSpeedX: number;
      rotSpeedY: number;
      phase: number;
    }

    const orbitPetals: OrbitPetal[] = [];
    for (let i = 0; i < 34; i++) {
      const mesh = new THREE.Mesh(floatPetalGeo, floatPetalMat);
      const scale = 0.55 + Math.random() * 0.95;
      mesh.scale.setScalar(scale);
      orbitGroup.add(mesh);
      orbitPetals.push({
        mesh,
        radius: 1.85 + Math.random() * 2.5,
        angle: Math.random() * Math.PI * 2,
        speed: (0.12 + Math.random() * 0.22) * (i % 2 === 0 ? 1 : -1),
        yBase: (Math.random() - 0.5) * 3.4,
        yAmp: 0.25 + Math.random() * 0.45,
        rotSpeedX: (Math.random() - 0.5) * 0.025,
        rotSpeedY: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    let smoothBloom = stateRef.current.bloomProgress;
    let smoothMx = 0;
    let smoothMy = 0;

    const animate = () => {
      const t = clock.getElapsedTime();
      const s = stateRef.current;

      // Smoothly lerp PBR colors between universes
      petalMat.color.lerp(s.primaryColor, 0.055);
      petalMat.sheenColor.lerp(s.accentColor, 0.055);
      const targetInner = s.primaryColor.clone().lerp(s.accentColor, 0.35);
      innerPetalMat.color.lerp(targetInner, 0.055);
      ribbonMat.color.lerp(s.ribbonColor, 0.055);
      floatPetalMat.color.lerp(s.accentColor, 0.055);
      rimLight.color.lerp(s.accentColor, 0.055);
      fillLight.color.lerp(s.ribbonColor, 0.055);

      // Decay pulse energy
      s.pulseEnergy *= 0.93;

      // Smooth bloom & cursor parallax
      smoothBloom += (s.bloomProgress - smoothBloom) * 0.08;
      smoothMx += (s.mouseX - smoothMx) * 0.07;
      smoothMy += (s.mouseY - smoothMy) * 0.07;

      // Flower visibility & scale
      flowerGroup.visible = s.showCenterFlower;
      if (s.showCenterFlower) {
        const pulseScale = 1 + s.pulseEnergy * 0.14;
        flowerGroup.scale.setScalar((0.88 + smoothBloom * 0.24) * pulseScale);
        flowerGroup.rotation.y = t * 0.22 + smoothMx * 0.9;
        flowerGroup.rotation.x = 0.58 + smoothMy * 0.45 + Math.sin(t * 0.7) * 0.04;
        flowerGroup.position.y = Math.sin(t * 0.9) * 0.12;

        // Unfold each concentric petal ring smoothly from bud -> full bloom
        for (let i = 0; i < petalRigs.length; i++) {
          const rig = petalRigs[i];
          const stagger = Math.max(0, Math.min(1, smoothBloom * 1.25 - rig.ringIndex * 0.08));
          const eased = 1 - Math.pow(1 - stagger, 3);
          const breathe = Math.sin(t * 1.4 + rig.phase) * 0.035;
          rig.pivot.rotation.x =
            rig.closedTilt + (rig.openTilt - rig.closedTilt) * eased + breathe + s.pulseEnergy * 0.16;
        }
      }

      // Gently undulate the 3D satin silk ribbon
      ribbonMesh.rotation.y = t * 0.18 + smoothMx * 0.6;
      ribbonMesh.rotation.x = Math.sin(t * 0.45) * 0.12 + smoothMy * 0.35;
      ribbonMesh.rotation.z = Math.cos(t * 0.35) * 0.08;
      const ribbonScale = 0.95 + smoothBloom * 0.12 + s.pulseEnergy * 0.1;
      ribbonMesh.scale.setScalar(ribbonScale);

      // Orbit 3D floating petals around the bouquet/flower
      for (let i = 0; i < orbitPetals.length; i++) {
        const op = orbitPetals[i];
        const a = op.angle + t * op.speed;
        const r = op.radius + s.pulseEnergy * 1.35 + smoothBloom * 0.25;
        op.mesh.position.set(
          Math.cos(a) * r + smoothMx * 0.7,
          op.yBase + Math.sin(t * 0.8 + op.phase) * op.yAmp - smoothMy * 0.5,
          Math.sin(a) * r * 0.7
        );
        op.mesh.rotation.x += op.rotSpeedX;
        op.mesh.rotation.y += op.rotSpeedY;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      petalGeos.forEach((g) => g.dispose());
      coreGeo.dispose();
      ribbonGeo.dispose();
      floatPetalGeo.dispose();
      petalMat.dispose();
      innerPetalMat.dispose();
      coreMat.dispose();
      ribbonMat.dispose();
      floatPetalMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};

