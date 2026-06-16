import { CONFIG } from '../config.js';

export class Bullet {
  constructor(x, y, angle, sprite) {
    const cfg = CONFIG.player;
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * cfg.bulletSpeed;
    this.vy = Math.sin(angle) * cfg.bulletSpeed;
    this.angle = angle;
    this.radius = 5;
    this.damage = cfg.bulletDamage;
    this.life = cfg.bulletLife;
    this.sprite = sprite;
    this.dead = false;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;
    if (
      this.life <= 0 ||
      this.x < -20 || this.x > CONFIG.width + 20 ||
      this.y < -20 || this.y > CONFIG.height + 20
    ) {
      this.dead = true;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);
    ctx.drawImage(this.sprite, -this.sprite.width / 2, -this.sprite.height / 2);
    ctx.restore();
  }
}
