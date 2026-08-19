// Web Audio API based festive sound synthesis (Dhak & Shankha effect)

class FestiveAudioService {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  // Play realistic Dhak (Bengali festival drum) beat burst
  public playDhakBeat() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const beats = [0, 0.12, 0.24, 0.42, 0.54, 0.72, 0.84, 0.96];

      beats.forEach((timeOffset, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // Alternating rim strike & bass membrane
        const isRim = idx % 2 === 0;
        osc.type = isRim ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isRim ? 280 : 160, now + timeOffset);
        osc.frequency.exponentialRampToValueAtTime(60, now + timeOffset + 0.09);

        gain.gain.setValueAtTime(isRim ? 0.35 : 0.45, now + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + timeOffset + 0.1);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.12);
      });
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  // Play sacred conch / Shankha resonant festive chime on successful vote
  public playVoteCelebration() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // Shankha / Conch rich overtone synthesis
      const baseFreq = 440; // A4
      const harmonics = [1, 1.5, 2, 2.5, 3];

      harmonics.forEach((h, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = idx === 0 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(baseFreq * h, now);
        osc.frequency.linearRampToValueAtTime(baseFreq * h * 1.05, now + 0.4);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * h * 0.95, now + 1.2);

        const volume = 0.2 / (idx + 1);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 1.4);
      });

      // Quick accompanying festive drum roll
      setTimeout(() => {
        this.playDhakBeat();
      }, 200);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }
}

export const festiveAudio = new FestiveAudioService();
