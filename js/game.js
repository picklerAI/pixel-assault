import { CONFIG } from './config.js';
import { STATE } from './states.js';
import { Player } from './entities/player.js';
import { Enemy } from './entities/enemy.js';
import { Bullet } from './entities/bullet.js';
import { ParticleSystem } from './entities/particle.js';
import { Spawner } from './systems/spawner.js';
import { resolveCollisions } from './systems/collision.js';
import { drawHud } from './systems/hud.js';
import { drawMenu, drawPause, drawTransition, drawGameOver, drawWin } from './systems/screens.js';
import { AudioSys } from './systems/audio.js';

export class Game {
  constructor(canvas, sprites, input) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.sprites = sprites;
    this.input = input;
    this.audio = new AudioSys();

    this.state = STATE.MENU;
    this.time = 0;
    this.stateTime = 0;
    this.score = 0;
    this.bestScore = 0;
    this.shakeAmount = 0;
    this.gameOverDelay = 0;

    this.player = null;
    this.enemies = [];
    this.bullets = [];
    this.particles = new ParticleSystem();
    this.spawner = new Spawner();

    this.floor = this.buildFloor();
  }

  // Pre-render a subtle checkered floor so the arena isn't a flat void.
  buildFloor() {
    const c = document.createElement('canvas');
    c.width = CONFIG.width;
    c.height = CONFIG.height;
    const ctx = c.getContext('2d');
    const tile = 32;
    for (let y = 0; y < CONFIG.height / tile; y++) {
      for (let x = 0; x < CONFIG.width / tile; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? CONFIG.colors.floorA : CONFIG.colors.floorB;
        ctx.fillRect(x * tile, y * tile, tile, tile);
      }
    }
    // vignette
    const grad = ctx.createRadialGradient(
      CONFIG.width / 2, CONFIG.height / 2, CONFIG.height / 3,
      CONFIG.width / 2, CONFIG.height / 2, CONFIG.height
    );
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
    return c;
  }

  setState(state) {
    this.state = state;
    this.stateTime = 0;
  }

  reset() {
    this.score = 0;
    this.gameOverDelay = 0;
    this.player = new Player(CONFIG.width / 2, CONFIG.height / 2, this.sprites.player);
    this.enemies = [];
    this.bullets = [];
    this.particles.clear();
    this.spawner.startLevel(0);
  }

  startNextLevel() {
    this.spawner.startLevel(this.spawner.levelIndex + 1);
    this.enemies = [];
    this.bullets = [];
    // small heal between levels as a reward
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + 25);
  }

  // --- entity hooks ---

  spawnBullet(x, y, angle) {
    this.bullets.push(new Bullet(x, y, angle, this.sprites.bullet[0]));
    this.particles.muzzleFlash(x, y, angle);
    this.audio.shoot();
  }

  spawnEnemy(type, x, y, levelIndex) {
    this.enemies.push(new Enemy(type, x, y, this.sprites[type], levelIndex));
  }

  onEnemyKilled(enemy) {
    this.score += enemy.score;
    const palette = { grunt: '#7fa45e', runner: '#e8843c', brute: '#a23b3b' }[enemy.type];
    this.particles.deathPuff(enemy.x, enemy.y, palette);
    this.audio.enemyDeath();
  }

  onPlayerHit() {
    this.shakeAmount = 7;
    this.particles.playerHit(this.player.x, this.player.y);
    this.audio.playerHit();
  }

  onWaveStart() {
    // hook for future wave-start effects
  }

  // --- update ---

  update(dt) {
    this.time += dt;
    this.stateTime += dt;
    const input = this.input;

    if (input.justPressed('KeyM')) this.audio.toggleMute();

    switch (this.state) {
      case STATE.MENU:
        if (input.justPressed('Enter') || input.mouse.clicked) {
          this.audio.ensure();
          this.reset();
          this.setState(STATE.PLAYING);
        }
        break;

      case STATE.PLAYING:
        this.updatePlay(dt);
        break;

      case STATE.PAUSED:
        if (input.justPressed('KeyP') || input.justPressed('Escape')) {
          this.setState(STATE.PLAYING);
        }
        break;

      case STATE.TRANSITION:
        if (this.stateTime >= CONFIG.transitionTime || input.justPressed('Enter')) {
          this.startNextLevel();
          this.setState(STATE.PLAYING);
        }
        break;

      case STATE.GAME_OVER:
      case STATE.WIN:
        if (input.justPressed('Enter') || input.mouse.clicked) {
          this.setState(STATE.MENU);
        }
        break;
    }

    input.endFrame();
  }

  updatePlay(dt) {
    const input = this.input;
    if (input.justPressed('KeyP') || input.justPressed('Escape')) {
      this.setState(STATE.PAUSED);
      return;
    }

    this.player.update(dt, input, this);

    for (const b of this.bullets) b.update(dt);
    this.bullets = this.bullets.filter((b) => !b.dead);

    for (const e of this.enemies) e.update(dt, this.player);
    this.enemies = this.enemies.filter((e) => !e.dead);

    resolveCollisions(this);
    this.particles.update(dt);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 20);

    // Player death: let the death animation play out, then game over.
    if (this.player.dead) {
      this.gameOverDelay += dt;
      if (this.gameOverDelay > 1.2) {
        this.bestScore = Math.max(this.bestScore, this.score);
        this.audio.gameOver();
        this.setState(STATE.GAME_OVER);
      }
      return;
    }

    // Wave/level progression (paused while the player is dead).
    const result = this.spawner.update(dt, this);
    if (result === 'levelComplete') {
      this.bestScore = Math.max(this.bestScore, this.score);
      if (this.spawner.isLastLevel) {
        this.audio.win();
        this.setState(STATE.WIN);
      } else {
        this.audio.levelUp();
        this.setState(STATE.TRANSITION);
      }
    }
  }

  // --- render ---

  render() {
    const ctx = this.ctx;
    ctx.save();

    // Screen shake.
    if (this.shakeAmount > 0.5) {
      ctx.translate(
        (Math.random() - 0.5) * this.shakeAmount * 2,
        (Math.random() - 0.5) * this.shakeAmount * 2
      );
    }

    ctx.fillStyle = CONFIG.colors.bg;
    ctx.fillRect(-10, -10, CONFIG.width + 20, CONFIG.height + 20);
    ctx.drawImage(this.floor, 0, 0);

    const inGame = this.state !== STATE.MENU;
    if (inGame && this.player) {
      for (const e of this.enemies) e.draw(ctx);
      for (const b of this.bullets) b.draw(ctx);
      this.player.draw(ctx);
      this.particles.draw(ctx);
      drawHud(ctx, this);
    }

    switch (this.state) {
      case STATE.MENU: drawMenu(ctx, this); break;
      case STATE.PAUSED: drawPause(ctx); break;
      case STATE.TRANSITION: drawTransition(ctx, this); break;
      case STATE.GAME_OVER: drawGameOver(ctx, this); break;
      case STATE.WIN: drawWin(ctx, this); break;
    }

    ctx.restore();
  }
}
