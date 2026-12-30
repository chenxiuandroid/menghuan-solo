// Synthesized Tang-Dynasty Guofeng pentatonic BGM & tactile RPG sound effects via Web Audio API

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;
  public bgmEnabled = false;
  private bgmMode: 'town' | 'battle' = 'town';
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  private ensureCtx(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.14,
    delay = 0
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  setBgmMode(mode: 'town' | 'battle'): void {
    if (this.bgmMode === mode) return;
    this.bgmMode = mode;
    this.bgmStep = 0;
    if (this.bgmEnabled) {
      this.stopBgmLoop();
      this.startBgmLoop();
    }
  }

  toggleBgm(): boolean {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled) {
      this.muted = false;
      this.startBgmLoop();
    } else {
      this.stopBgmLoop();
    }
    return this.bgmEnabled;
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private startBgmLoop(): void {
    this.stopBgmLoop();
    // Classic Chinese pentatonic scale (C D E G A)
    const townMelody = [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440, 523.25, 587.33, 659.25, 880, 783.99, 659.25, 587.33, 523.25, 0];
    const battleMelody = [440, 523.25, 587.33, 659.25, 587.33, 523.25, 440, 392, 440, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440];
    const interval = this.bgmMode === 'town' ? 420 : 230;

    this.bgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled || this.muted) return;
      const notes = this.bgmMode === 'town' ? townMelody : battleMelody;
      const f = notes[this.bgmStep % notes.length];
      if (f > 0) {
        if (this.bgmMode === 'town') {
          // Gentle plucked guzheng note + soft bass
          this.playTone(f, f * 0.997, 0.55, 'triangle', 0.032);
          if (this.bgmStep % 4 === 0) {
            this.playTone(f / 2, f / 2, 0.8, 'sine', 0.025);
          }
        } else {
          // Energetic battle motif + war drum pulse
          this.playTone(f, f, 0.22, 'triangle', 0.036);
          if (this.bgmStep % 2 === 0) {
            this.playTone(135, 55, 0.12, 'sine', 0.045);
          }
        }
      }
      this.bgmStep += 1;
    }, interval);
  }

  click(): void {
    this.playTone(620, 880, 0.06, 'sine', 0.07);
  }

  step(): void {
    this.playTone(210, 120, 0.045, 'triangle', 0.025);
  }

  portal(): void {
    [392, 523.25, 659.25, 1046.5].forEach((f, i) => {
      this.playTone(f, f * 1.15, 0.26, 'sine', 0.08, i * 0.05);
    });
  }

  forgeHammer(): void {
    this.playTone(880, 310, 0.16, 'square', 0.11);
    this.playTone(1420, 1180, 0.28, 'triangle', 0.09, 0.02);
  }

  treasureDig(): void {
    this.playTone(320, 160, 0.12, 'sawtooth', 0.08);
    this.playTone(587.33, 880, 0.22, 'triangle', 0.1, 0.12);
    this.playTone(1046.5, 1318.5, 0.34, 'sine', 0.1, 0.22);
  }

  slash(crit = false): void {
    this.playTone(crit ? 520 : 360, 95, crit ? 0.18 : 0.12, 'sawtooth', crit ? 0.16 : 0.1);
    if (crit) {
      this.playTone(980, 420, 0.22, 'triangle', 0.12, 0.03);
    }
  }

  magic(kind: 'water' | 'fire' | 'rock' | 'thunder' | 'seal' | 'heal' | 'buff' | 'stunt'): void {
    if (kind === 'heal' || kind === 'buff') {
      [523.25, 587.33, 659.25, 783.99].forEach((f, i) => {
        this.playTone(f, f * 1.01, 0.26, 'sine', 0.08, i * 0.055);
      });
      return;
    }
    if (kind === 'seal') {
      this.playTone(880, 440, 0.22, 'sine', 0.1);
      this.playTone(660, 330, 0.25, 'triangle', 0.09, 0.08);
      return;
    }
    if (kind === 'stunt') {
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone(f, f, 0.35, 'triangle', 0.11, i * 0.045);
      });
      return;
    }
    if (kind === 'rock') {
      this.playTone(190, 52, 0.28, 'sawtooth', 0.18);
      this.playTone(120, 42, 0.32, 'square', 0.09, 0.04);
      return;
    }
    if (kind === 'thunder') {
      this.playTone(1100, 140, 0.2, 'sawtooth', 0.14);
      this.playTone(760, 95, 0.24, 'square', 0.09, 0.05);
      return;
    }
    this.playTone(kind === 'water' ? 680 : 420, kind === 'water' ? 240 : 120, 0.24, 'triangle', 0.13);
    this.playTone(kind === 'water' ? 920 : 620, 200, 0.22, 'sine', 0.08, 0.06);
  }

  achievement(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, n * 1.003, i === notes.length - 1 ? 0.65 : 0.24, 'triangle', 0.13, i * 0.065);
    });
  }

  alchemySwirl(): void {
    [220, 293.66, 392, 523.25, 659.25].forEach((f, i) => {
      this.playTone(f, f * 1.25, 0.25, 'sine', 0.07, i * 0.12);
    });
  }

  alchemyBoom(jackpot: boolean): void {
    this.playTone(180, 65, 0.35, 'sawtooth', 0.16);
    if (jackpot) {
      this.achievement();
    } else {
      this.playTone(440, 660, 0.28, 'triangle', 0.11, 0.18);
    }
  }

  bookSlap(droppedSpecial: boolean): void {
    if (droppedSpecial) {
      this.playTone(420, 140, 0.38, 'sawtooth', 0.15);
      this.playTone(300, 110, 0.42, 'triangle', 0.12, 0.14);
    } else {
      this.playTone(540, 760, 0.14, 'triangle', 0.11);
      this.playTone(760, 920, 0.18, 'sine', 0.09, 0.07);
    }
  }

  identify(level: 'normal' | 'good' | 'epic' | 'mythic'): void {
    if (level === 'mythic') {
      this.achievement();
      setTimeout(() => this.achievement(), 260);
    } else if (level === 'epic') {
      this.achievement();
    } else if (level === 'good') {
      this.playTone(587.33, 880, 0.22, 'triangle', 0.11);
      this.playTone(880, 1174.66, 0.28, 'sine', 0.1, 0.08);
    } else {
      this.playTone(460, 580, 0.14, 'sine', 0.08);
    }
  }

  emotePop(): void {
    this.playTone(540, 920, 0.09, 'sine', 0.09);
    this.playTone(880, 1180, 0.08, 'triangle', 0.07, 0.045);
  }

  innerCoreChime(): void {
    [523.25, 659.25, 987.77, 1318.5].forEach((f, i) => {
      this.playTone(f, f * 1.02, 0.32, 'sine', 0.1, i * 0.055);
    });
  }

  jackpotFanfare(): void {
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      this.playTone(f, f * 1.005, i === 5 ? 0.7 : 0.22, 'triangle', 0.12, i * 0.06);
    });
  }
}

export const sfx = new SoundEngine();
