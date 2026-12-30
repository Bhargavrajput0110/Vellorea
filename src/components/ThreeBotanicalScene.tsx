import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, Eye, Palette } from 'lucide-react';

interface ThreeBotanicalSceneProps {
  className?: string;
  themeColor?: string;
  showControls?: boolean;
}

const PALETTE_PRESETS = [
  { id: 'crimson', name: 'Nocturne Crimson', color: '#5B1525', stamen: '#D4AF37', roughness: 0.35, metalness: 0.1 },
  { id: 'ivory', name: 'Seraphic Ivory', color: '#F7F3EB', stamen: '#C5A880', roughness: 0.45, metalness: 0.05 },
  { id: 'rose-gold', name: 'Gilded Antique Gold', color: '#C8A97E', stamen: '#F3E5AB', roughness: 0.25, metalness: 0.55 },
  { id: 'blush', name: 'Cashmere Blush', color: '#E5B9B0', stamen: '#C5A880', roughness: 0.4, metalness: 0.1 },
  { id: 'emerald', name: 'Verdant Forest', color: '#1B3B2B', stamen: '#D4AF37', roughness: 0.3, metalness: 0.2 }
];

export const ThreeBotanicalScene: React.FC<ThreeBotanicalSceneProps> = ({
  className = '',
  themeColor = '#5B1525',
  showControls = true
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState(PALETTE_PRESETS[0]);
  const [isRotating, setIsRotating] = useState(true);
  const [isWireframe, setIsWireframe] = useState(false);
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const flowerGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 4.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    currentMount.appendChild(renderer.domElement);

    // 2. Lighting (Haute Couture Studio Lighting)
    const ambientLight = new THREE.AmbientLight(0xfff7ea, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffedd5, 2.8);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc5a880, 1.8);
    fillLight.position.set(-4, 2, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffdfba, 2.5, 10);
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    // 3. Flower Construction (Procedural Organic Rose)
    const flowerGroup = new THREE.Group();
    flowerGroupRef.current = flowerGroup;
    scene.add(flowerGroup);

    materialsRef.current = [];

    // Helper to generate curved organic petal geometry
    const createPetalGeometry = (widthScale = 1, lengthScale = 1, curvature = 0.5) => {
      const geom = new THREE.PlaneGeometry(0.8 * widthScale, 1.2 * lengthScale, 16, 16);
      const pos = geom.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        
        // Curve petal inwards/outwards organically
        const distFromCenter = Math.sqrt(x * x);
        const zCurve = Math.sin((y + 0.6) * Math.PI * 0.8) * curvature * (1 - distFromCenter * 0.4);
        const cup = (x * x) * 0.6 * curvature;

        pos.setZ(i, zCurve - cup);
      }
      geom.computeVertexNormals();
      return geom;
    };

    // Petal Layers
    const layers = [
      { count: 4, radius: 0.15, height: 0.3, width: 0.4, length: 0.6, curl: 0.9, tilt: 0.2 },
      { count: 6, radius: 0.32, height: 0.22, width: 0.65, length: 0.85, curl: 0.75, tilt: 0.45 },
      { count: 8, radius: 0.55, height: 0.12, width: 0.9, length: 1.1, curl: 0.6, tilt: 0.7 },
      { count: 10, radius: 0.82, height: 0.02, width: 1.15, length: 1.35, curl: 0.45, tilt: 1.05 },
      { count: 12, radius: 1.1, height: -0.1, width: 1.3, length: 1.5, curl: 0.3, tilt: 1.35 },
    ];

    layers.forEach((layer, layerIdx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(activePreset.color),
        roughness: activePreset.roughness,
        metalness: activePreset.metalness,
        side: THREE.DoubleSide,
        wireframe: isWireframe,
      });
      materialsRef.current.push(mat);

      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2 + (layerIdx * 0.5);
        const geom = createPetalGeometry(layer.width, layer.length, layer.curl);
        const petal = new THREE.Mesh(geom, mat);

        petal.position.x = Math.cos(angle) * layer.radius;
        petal.position.z = Math.sin(angle) * layer.radius;
        petal.position.y = layer.height;

        // Orient petal to look outward and tilt
        petal.rotation.y = -angle + Math.PI / 2;
        petal.rotation.x = layer.tilt;
        petal.rotation.z = Math.sin(i * 1.5) * 0.1;

        flowerGroup.add(petal);
      }
    });

    // Golden Stamen Center
    const stamenCount = 45;
    const stamenMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(activePreset.stamen),
      metalness: 0.8,
      roughness: 0.2,
      wireframe: isWireframe,
    });
    materialsRef.current.push(stamenMat);

    for (let i = 0; i < stamenCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / stamenCount);
      const theta = Math.sqrt(stamenCount * Math.PI) * phi;
      const r = 0.15 * Math.random();

      const stamenGeom = new THREE.CylinderGeometry(0.008, 0.008, 0.25 + Math.random() * 0.15, 6);
      const tipGeom = new THREE.SphereGeometry(0.022, 8, 8);

      const stamenMesh = new THREE.Mesh(stamenGeom, stamenMat);
      const tipMesh = new THREE.Mesh(tipGeom, stamenMat);
      tipMesh.position.y = 0.14;
      stamenMesh.add(tipMesh);

      stamenMesh.position.x = Math.sin(phi) * Math.cos(theta) * r;
      stamenMesh.position.z = Math.sin(phi) * Math.sin(theta) * r;
      stamenMesh.position.y = 0.25 + Math.random() * 0.1;

      stamenMesh.rotation.x = (Math.random() - 0.5) * 0.4;
      stamenMesh.rotation.z = (Math.random() - 0.5) * 0.4;

      flowerGroup.add(stamenMesh);
    }

    // 4. Floating Golden Pollen / Dew Particle Field
    const particleCount = 180;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 7;
      positions[i + 1] = (Math.random() - 0.5) * 5;
      positions[i + 2] = (Math.random() - 0.5) * 5;
      scales[i / 3] = Math.random() * 0.04 + 0.01;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xdfcca6,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Initial flower tilt for maximum aesthetic view
    flowerGroup.rotation.x = 0.65;
    flowerGroup.rotation.y = -0.3;

    // 5. Interactive Drag & Mouse Parallax
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationX = 0.65;
    let targetRotationY = -0.3;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = currentMount.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;

        previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        // Subtle ambient parallax
        camera.position.x = normX * 0.4;
        camera.position.y = 1.2 + normY * 0.3;
        camera.lookAt(0, 0.2, 0);
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    currentMount.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // 6. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Soft auto-rotation if enabled
      if (isRotating && !isDragging) {
        targetRotationY += 0.003;
      }

      // Smooth damping interpolation
      flowerGroup.rotation.y += (targetRotationY - flowerGroup.rotation.y) * 0.08;
      flowerGroup.rotation.x += (targetRotationX - flowerGroup.rotation.x) * 0.08;

      // Gentle floating breathing effect
      flowerGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.06;

      // Gently animate particles
      particles.rotation.y = elapsedTime * 0.04;
      particles.rotation.x = Math.sin(elapsedTime * 0.02) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // 7. Resize handling
    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [activePreset, isRotating, isWireframe]);

  const handlePresetChange = (preset: typeof PALETTE_PRESETS[0]) => {
    setActivePreset(preset);
    materialsRef.current.forEach((mat) => {
      mat.color.set(preset.color);
      mat.roughness = preset.roughness;
      mat.metalness = preset.metalness;
    });
  };

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={mountRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-700" 
      />

      {/* Floating 3D Interaction Pill & Controls (Awwwards Grade) */}
      {showControls && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 pointer-events-auto">
          {/* Preset Selector */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#121816]/85 backdrop-blur-md border border-[#C5A880]/30 shadow-2xl">
            {PALETTE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handlePresetChange(preset)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all ${
                  activePreset.id === preset.id
                    ? 'bg-[#C5A880] text-[#121816] font-medium shadow-md'
                    : 'text-[#FAF7F2]/75 hover:text-white hover:bg-white/10'
                }`}
                title={preset.name}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/20"
                  style={{ backgroundColor: preset.color }}
                />
                <span className="hidden sm:inline font-serif text-[11px] tracking-wider">{preset.name}</span>
              </button>
            ))}
          </div>

          {/* Micro Action Bar */}
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-widest text-[#FAF7F2]/60 bg-[#121816]/70 px-4 py-1.5 rounded-full backdrop-blur-md border border-[#C5A880]/20">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#C5A880] animate-pulse" />
              <span>Interactive 3D Bloom</span>
            </span>
            <span className="text-[#C5A880]/40">•</span>
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="hover:text-[#C5A880] transition-colors flex items-center gap-1"
            >
              <RotateCw className={`w-3 h-3 ${isRotating ? 'text-[#C5A880]' : ''}`} />
              <span>{isRotating ? 'Orbit Active' : 'Orbit Paused'}</span>
            </button>
            <span className="text-[#C5A880]/40">•</span>
            <button
              onClick={() => setIsWireframe(!isWireframe)}
              className="hover:text-[#C5A880] transition-colors flex items-center gap-1"
            >
              <Eye className="w-3 h-3" />
              <span>{isWireframe ? 'Shaded' : 'Couture Mesh'}</span>
            </button>
            <span className="hidden md:inline text-[#C5A880]/40">•</span>
            <span className="hidden md:inline text-[10px] lowercase text-[#C5A880]/70 italic">
              drag to sculpt light
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

