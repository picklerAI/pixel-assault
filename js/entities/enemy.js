import { CONFIG } from '../config.js';
import { Animator } from '../sprites/animator.js';

export class Enemy {
  constructor(type, x, y, sprites, levelIndex) {
    const base = CONFIG.enemies[type];
    const diff = CONFIG.difficulty;
    this.type = type;
    this.x = x;
    this.y = y;
    this.radius = base.radius;
    this.speed = base.speed * (1 + diff.speedScale * levelIndex);
    this.hp = Math.round(base.hp * (1 + diff.hpScale * levelIndex));
    this.damage = base.damage;
    this.score = base.score;
    this.angle = 0;
    this.dying = false;
    this.dead = false;
    this.hitFlash = 0;
    this.attackCooldown = 0;
    this.jitterPhase = Math.random() * Math.PI * 2; // runner weave offset
    this.time = 0;

    this.walkAnim = new Animator(sprites.walk, type === 'runner' ? 0.1 : 0.18);
    this.deathAnim = new Animator(sprites.death, 0.08, false);
  }

  update(dt, player) {
    this.time += dt;
    this.hitFlash -= dt;
    this.attackCooldown -= dt;

    if (this.dying) {
      this.deathAnim.update(dt);
      if (this.deathAnim.done()) this.dead = true;
      return;
    }

    // Seek the player; runners weave sideways while closing in.
    let a = Math.atan2(player.y - this.y, player.x - this.x);
    if (this.type === 'runner') {
      a += Math.sin(this.time * 6 + this.jitterPhase) * 0.5;
    }
    this.angle = a;
    this.x += Math.cos(a) * this.speed * dt;
    this.y += Math.sin(a) * this.speed * dt;
    this.walkAnim.update(dt);
  }

  takeDamage(amount) {
    if (this.dying) return false;
    this.hp -= amount;
    this.hitFlash = 0.08;
    if (this.hp <= 0) {
      this.dying = true; // plays death animation, no longer collides
      return true;
    }
    return false;
  }

  // Returns true if this enemy can hurt the player right now.
  tryAttack() {
    if (this.dying || this.attackCooldown > 0) return false;
    this.attackCooldown = 0.6;
    return true;
  }

  draw(ctx) {
    const frame = this.dying ? this.deathAnim.current() : this.walkAnim.current();
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);
    if (this.hitFlash > 0) {
      ctx.globalAlpha = 0.5; // brief flash when hit
    }
    ctx.drawImage(frame, -frame.width / 2, -frame.height / 2);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}
