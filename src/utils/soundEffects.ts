/**
 * High-fidelity Web Audio sound synthesis for tactile UI feedback.
 * No external audio files or downloads required.
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private lastScrollTickTime: number = 0;
  private lastPointerPos: { x: number; y: number } | null = null;
  private accumulatedDistance: number = 0;
  private readonly SCROLL_STEP_PX = 38; // Distance in pixels per wheel notch tick

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  /**
   * Plays a crisp, realistic mechanical mouse click sound
   * Synthesized using a dual-transient microswitch acoustic model:
   * 1. Ultra-fast high-frequency snap impulse (contact strike)
   * 2. Resonant micro-body decay (switch housing)
   */
  public playMouseClick(): void {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Slight pitch variation for organic authenticity
      const pitchVariation = 0.95 + Math.random() * 0.1;

      // Master gain for click
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.22, now);
      masterGain.connect(ctx.destination);

      // --- Part 1: High-Frequency Snap (Noise burst through bandpass) ---
      const bufferSize = Math.floor(ctx.sampleRate * 0.012); // 12ms noise
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(2800 * pitchVariation, now);
      bandpass.Q.setValueAtTime(3.2, now);

      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(1.0, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.011);

      whiteNoise.connect(bandpass);
      bandpass.connect(snapGain);
      snapGain.connect(masterGain);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.012);

      // --- Part 2: Tactile Switch Housing Pop (Fast pitch dropping sine) ---
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(750 * pitchVariation, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.018);

      oscGain.gain.setValueAtTime(0.65, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

      osc.connect(oscGain);
      oscGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.019);
    } catch {
      // Audio fallback protection
    }
  }

  /**
   * Plays a subtle mechanical scroll wheel ratchet notch tick
   * Synthesized to mimic physical rotary mouse wheel steps
   */
  public playScrollWheelTick(): void {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Throttle rapid repeated ticks to prevent acoustic distortion
    if (now - this.lastScrollTickTime < 0.035) return;
    this.lastScrollTickTime = now;

    try {
      const pitchVar = 0.96 + Math.random() * 0.08;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.12, now);
      masterGain.connect(ctx.destination);

      // Micro noise burst for the mechanical ratchet spring
      const bufferSize = Math.floor(ctx.sampleRate * 0.007); // 7ms
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450 * pitchVar, now);
      filter.Q.setValueAtTime(5.0, now);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.9, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.0065);

      noise.connect(filter);
      filter.connect(env);
      env.connect(masterGain);

      noise.start(now);
      noise.stop(now + 0.007);

      // Subtle low click
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420 * pitchVar, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.008);

      oscGain.gain.setValueAtTime(0.4, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.008);

      osc.connect(oscGain);
      oscGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.009);
    } catch {
      // Audio fallback protection
    }
  }

  /**
   * Tracks pointer coordinates within the interactive background
   * and triggers authentic mechanical scroll ticks based on distance moved
   */
  public handleInteractiveBackgroundPointer(x: number, y: number): void {
    if (this.lastPointerPos === null) {
      this.lastPointerPos = { x, y };
      return;
    }

    const dx = x - this.lastPointerPos.x;
    const dy = y - this.lastPointerPos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    this.lastPointerPos = { x, y };
    this.accumulatedDistance += dist;

    if (this.accumulatedDistance >= this.SCROLL_STEP_PX) {
      this.accumulatedDistance = 0;
      this.playScrollWheelTick();
    }
  }

  public resetPointerTracking(): void {
    this.lastPointerPos = null;
    this.accumulatedDistance = 0;
  }
}

export const soundManager = new SoundManager();
