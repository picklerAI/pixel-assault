import { CONFIG } from '../config.js';
import { Animator } from '../sprites/animator.js';

export class Player {
  constructor(x, y, sprites) {
    const cfg = CONFIG.player;
    this.x = x;
    this.y = y;
    this.angle = -Math.PI / 2;
    this.radius = cfg.radius;
    this.hp = cfg.maxHp;
    this.maxHp = cfg.maxHp;
    this.speed = cfg.speed;
    this.cooldown = 0;
    this.shootTimer = 0;
    this.invuln = 0;
    this.dead = false;
    this.moving = false;

    this.sprites = sprites;
    this.anims = {
      idle: new Animator(sprites.idle, 0.4),
      walk: new Animator(sprites.walk, 0.12),
      shoot: new Animator(sprites.shoot, 0.05),
      death: new Animator(sprites.death, 0.12, false),
    };
    this.animName = 'idle';
  }

  get anim() {
    return this.anims[this.animName];
  }

  setAnim(name) {
    if (this.animName !== name) {
      this.animName = name;
      this.anim.reset();
    }
  }

  update(dt, input, game) {
    if (this.dead) {
      this.anim.update(dt);
      return;
    }

    // Movement: WASD, normalized diagonals, clamped to play area.
    let dx = (input.isDown('KeyD') ? 1 : 0) - (input.isDown('KeyA') ? 1 : 0);
    let dy = (input.isDown('KeyS') ? 1 : 0) - (input.isDown('KeyW') ? 1 : 0);
    this.moving = dx !== 0 || dy !== 0;
    if (this.moving) {
      const len = Math.hypot(dx, dy);
      this.x += (dx / len) * this.speed * dt;
      this.y += (dy / len) * this.speed * dt;
    }
    this.x = Math.max(this.radius, Math.min(CONFIG.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(CONFIG.height - this.radius, this.y));

    // Aim at the mouse.
    this.angle = Math.atan2(input.mouse.y - this.y, input.mouse.x - this.x);

    // Shooting.
    this.cooldown -= dt;
    if (input.mouse.down && this.cooldown <= 0) {
      this.cooldown = 1 / CONFIG.player.fireRate;
      this.shootTimer = 0.1;
      const off = CONFIG.player.muzzleOffset;
      const tipX = this.x + Math.cos(this.angle) * off;
      const tipY = this.y + Math.sin(this.angle) * off;
      game.spawnBullet(tipX, tipY, this.angle);
    }
    this.shootTimer -= dt;
    this.invuln -= dt;

    this.setAnim(this.shootTimer > 0 ? 'shoot' : this.moving ? 'walk' : 'idle');
    this.anim.update(dt);
  }

  hit(damage, game) {
    if (this.invuln > 0 || this.dead) return;
    this.hp -= damage;
    this.invuln = CONFIG.player.invulnTime;
    game.onPlayerHit();
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      this.setAnim('death');
    }
  }

  draw(ctx) {
    // Invulnerability flicker: skip drawing on alternating intervals.
    if (this.invuln > 0 && !this.dead && Math.floor(this.invuln * 12) % 2 === 0) return;
    const frame = this.anim.current();
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2); // sprites are authored facing up
    ctx.drawImage(frame, -frame.width / 2, -frame.height / 2);
    ctx.restore();
  }
}
