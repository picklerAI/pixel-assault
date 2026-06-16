// Lightweight visual particles: muzzle flash, blood, death puffs, hit sparks.
export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  spawn(x, y, vx, vy, life, color, size) {
    this.particles.push({ x, y, vx, vy, life, maxLife: life, color, size });
  }

  burst(x, y, { count, speed, color, size = 3, life = 0.4, angle = null, spread = Math.PI * 2 }) {
    for (let i = 0; i < count; i++) {
      const a = angle === null
        ? Math.random() * Math.PI * 2
        : angle + (Math.random() - 0.5) * spread;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, life * (0.6 + Math.random() * 0.4), color, size);
    }
  }

  muzzleFlash(x, y, angle) {
    this.burst(x, y, { count: 5, speed: 180, color: '#ffd166', size: 3, life: 0.12, angle, spread: 0.7 });
  }

  blood(x, y, angle) {
    this.burst(x, y, { count: 6, speed: 120, color: '#9e2b2b', size: 3, life: 0.35, angle, spread: 1.6 });
  }

  deathPuff(x, y, color) {
    this.burst(x, y, { count: 14, speed: 100, color, size: 4, life: 0.5 });
  }

  playerHit(x, y) {
    this.burst(x, y, { count: 10, speed: 160, color: '#f97316', size: 3, life: 0.4 });
  }

  update(dt) {
    const ps = this.particles;
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
      p.life -= dt;
      if (p.life <= 0) ps.splice(i, 1);
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(p.life / p.maxLife, 0);
      ctx.fillStyle = p.color;
      const s = p.size;
      ctx.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
    }
    ctx.globalAlpha = 1;
  }

  clear() {
    this.particles.length = 0;
  }
}
