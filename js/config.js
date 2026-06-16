// All tunable game constants live here. Balance the game from this file.

export const CONFIG = {
  width: 960,
  height: 640,
  pixelScale: 3, // logical pixel -> screen pixels for sprites

  player: {
    speed: 230,        // px/sec
    radius: 15,
    maxHp: 100,
    fireRate: 7,       // shots per second
    bulletSpeed: 600,
    bulletDamage: 10,
    bulletLife: 1.2,   // seconds
    invulnTime: 0.7,   // seconds of invulnerability after a hit
    muzzleOffset: 26,  // distance from center to gun tip
  },

  enemies: {
    grunt:  { speed: 75,  hp: 20, damage: 10, radius: 14, score: 100 },
    runner: { speed: 160, hp: 10, damage: 6,  radius: 10, score: 150 },
    brute:  { speed: 48,  hp: 70, damage: 25, radius: 21, score: 300 },
  },

  // Per-level multipliers: stat * (1 + scale * levelIndex)
  difficulty: {
    hpScale: 0.12,
    speedScale: 0.06,
  },

  // Each level is a list of waves; a wave maps enemy type -> count.
  levels: [
    { name: 'LEVEL 1', spawnInterval: 1.3,
      waves: [ { grunt: 4 }, { grunt: 5, runner: 1 } ] },
    { name: 'LEVEL 2', spawnInterval: 1.15,
      waves: [ { grunt: 5, runner: 2 }, { grunt: 5, runner: 3 } ] },
    { name: 'LEVEL 3', spawnInterval: 1.0,
      waves: [ { grunt: 5, runner: 3 }, { grunt: 4, runner: 3, brute: 1 } ] },
    { name: 'LEVEL 4', spawnInterval: 0.9,
      waves: [ { grunt: 6, runner: 4, brute: 1 }, { grunt: 5, runner: 4, brute: 2 } ] },
    { name: 'LEVEL 5', spawnInterval: 0.8,
      waves: [ { grunt: 6, runner: 5, brute: 2 }, { runner: 6, brute: 2 },
               { grunt: 8, runner: 6, brute: 3 } ] },
  ],

  transitionTime: 2.5, // seconds on the level-complete screen before auto-advance

  colors: {
    bg: '#13131f',
    floorA: '#161624',
    floorB: '#181828',
    hudText: '#e6e9f5',
    hudMuted: '#8b92b8',
    hpFill: '#e84a5f',
    hpBack: '#2a1020',
    accent: '#5eead4',
    danger: '#f97316',
  },
};
