import { CONFIG } from '../config.js';

// Wave/level controller: feeds enemies into the game from a config-driven table.
export class Spawner {
  constructor() {
    this.levelIndex = 0;
    this.waveIndex = 0;
    this.queue = [];
    this.spawnTimer = 0;
  }

  get level() {
    return CONFIG.levels[this.levelIndex];
  }

  get isLastLevel() {
    return this.levelIndex >= CONFIG.levels.length - 1;
  }

  startLevel(index) {
    this.levelIndex = index;
    this.waveIndex = 0;
    this.loadWave();
  }

  loadWave() {
    // Flatten the wave dict {grunt: 5, runner: 2} into a shuffled spawn queue.
    const wave = this.level.waves[this.waveIndex];
    this.queue = [];
    for (const [type, count] of Object.entries(wave)) {
      for (let i = 0; i < count; i++) this.queue.push(type);
    }
    for (let i = this.queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.queue[i], this.queue[j]] = [this.queue[j], this.queue[i]];
    }
    this.spawnTimer = 0.8; // brief breather before the wave starts
  }

  // Pick a point just outside a random screen edge.
  spawnPoint() {
    const m = 40;
    const side = Math.floor(Math.random() * 4);
    switch (side) {
      case 0: return { x: Math.random() * CONFIG.width, y: -m };
      case 1: return { x: CONFIG.width + m, y: Math.random() * CONFIG.height };
      case 2: return { x: Math.random() * CONFIG.width, y: CONFIG.height + m };
      default: return { x: -m, y: Math.random() * CONFIG.height };
    }
  }

  // Returns 'levelComplete' when the last wave of the level is cleared.
  update(dt, game) {
    if (this.queue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnTimer = this.level.spawnInterval;
        const type = this.queue.pop();
        const p = this.spawnPoint();
        game.spawnEnemy(type, p.x, p.y, this.levelIndex);
      }
    } else if (game.enemies.length === 0) {
      this.waveIndex++;
      if (this.waveIndex < this.level.waves.length) {
        this.loadWave();
        game.onWaveStart();
      } else {
        return 'levelComplete';
      }
    }
    return null;
  }
}
