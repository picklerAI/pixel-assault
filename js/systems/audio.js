// Retro SFX engine: oscillator blips, zero audio assets.
export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
  }

  // Must be called from a user gesture (autoplay policy).
  ensure() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.5;
        this.master.connect(this.ctx.destination);
      } catch {
        this.ctx = null; // game runs fine without audio
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
  }

  blip({ type = 'square', from = 440, to = 220, dur = 0.1, vol = 0.2, delay = 0 }) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t0 + dur);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  shoot()      { this.blip({ type: 'square',   from: 880, to: 280, dur: 0.07, vol: 0.12 }); }
  enemyHit()   { this.blip({ type: 'triangle', from: 320, to: 180, dur: 0.06, vol: 0.18 }); }
  enemyDeath() { this.blip({ type: 'sawtooth', from: 420, to: 60,  dur: 0.25, vol: 0.18 }); }
  playerHit()  { this.blip({ type: 'square',   from: 160, to: 70,  dur: 0.2,  vol: 0.25 }); }

  levelUp() {
    this.blip({ type: 'square', from: 440, to: 440, dur: 0.1, vol: 0.18 });
    this.blip({ type: 'square', from: 660, to: 660, dur: 0.1, vol: 0.18, delay: 0.12 });
    this.blip({ type: 'square', from: 880, to: 880, dur: 0.18, vol: 0.18, delay: 0.24 });
  }

  gameOver() {
    this.blip({ type: 'sawtooth', from: 300, to: 50, dur: 0.8, vol: 0.22 });
  }

  win() {
    this.blip({ type: 'square', from: 523, to: 523, dur: 0.12, vol: 0.18 });
    this.blip({ type: 'square', from: 659, to: 659, dur: 0.12, vol: 0.18, delay: 0.14 });
    this.blip({ type: 'square', from: 784, to: 784, dur: 0.12, vol: 0.18, delay: 0.28 });
    this.blip({ type: 'square', from: 1046, to: 1046, dur: 0.3, vol: 0.18, delay: 0.42 });
  }
}
