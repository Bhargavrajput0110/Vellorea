// Web Audio API ambient soundscape for Vellorea
// Generates a soft, ethereal harmonic chord pad and gentle botanical ambiance
// Completely self-contained, no external MP3/audio files needed!

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private oscillators: OscillatorNode[] = [];
  private gainNodes: GainNode[] = [];
  private masterGain: GainNode | null = null;

  public init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public play() {
    this.init();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    // Ethereal chord frequencies: F major 9 / D minor 11 (peaceful, luxury spa / floral garden vibe)
    const baseFreqs = [174.61, 220.00, 261.63, 329.63, 392.00]; // F3, A3, C4, E4, G4

    this.oscillators = [];
    this.gainNodes = [];

    baseFreqs.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), this.ctx.currentTime);

      // Low pass filter to make it warm and soft
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450 + idx * 80, this.ctx.currentTime);

      const targetGain = 0.04 / (idx + 1);
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(targetGain, this.ctx.currentTime + 3);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      this.oscillators.push(osc);
      this.gainNodes.push(gain);
    });

    this.isPlaying = true;
  }

  public stop() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    
    this.gainNodes.forEach(g => {
      try {
        g.gain.setValueAtTime(g.gain.value, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      } catch {
        // Safe catch
      }
    });

    setTimeout(() => {
      this.oscillators.forEach(o => {
        try { o.stop(); o.disconnect(); } catch {}
      });
      this.oscillators = [];
      this.gainNodes = [];
      this.isPlaying = false;
    }, 1300);
  }

  public playScentChime() {
    try {
      this.init();
      if (!this.ctx || !this.masterGain) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const chimeOsc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(587.33, this.ctx.currentTime); // D5
      chimeOsc.frequency.exponentialRampToValueAtTime(880.0, this.ctx.currentTime + 0.3); // A5

      chimeGain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(this.masterGain);

      chimeOsc.start();
      chimeOsc.stop(this.ctx.currentTime + 1.3);
    } catch {}
  }

  public playThemeChime(toDark: boolean) {
    try {
      this.init();
      if (!this.ctx || !this.masterGain) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const freqs = toDark 
        ? [523.25, 440.0, 349.23, 261.63] // Descending crystal twilight: C5 -> A4 -> F4 -> C4
        : [261.63, 329.63, 392.0, 523.25]; // Ascending dawn sunbeam: C4 -> E4 -> G4 -> C5

      freqs.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0.045, this.ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.08 + 0.9);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.ctx.currentTime + idx * 0.08);
        osc.stop(this.ctx.currentTime + idx * 0.08 + 0.95);
      });
    } catch {}
  }

  public getStatus() {
    return this.isPlaying;
  }
}

export const soundEngine = new AmbientSoundEngine();

