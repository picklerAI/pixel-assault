import { PIXELS } from './pixelData.js';
import { CONFIG } from '../config.js';

// Render one string-grid frame to an offscreen canvas at the given pixel scale.
function renderFrame(rows, palette, scale) {
  const w = rows[0].length;
  const h = rows.length;
  const c = document.createElement('canvas');
  c.width = w * scale;
  c.height = h * scale;
  const ctx = c.getContext('2d');
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      const color = palette[rows[y][x]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
  return c;
}

// Death animation: deterministically dissolve the base frame's pixels away.
function dissolveFrames(rows, palette, scale, steps = 4) {
  const frames = [];
  for (let s = 1; s <= steps; s++) {
    const out = rows.map((row, y) =>
      row
        .split('')
        .map((ch, x) => {
          if (ch === '.') return '.';
          return (x * 31 + y * 17) % (steps + 1) < s ? '.' : ch;
        })
        .join('')
    );
    frames.push(renderFrame(out, palette, scale));
  }
  return frames;
}

// Build the full sprite registry at boot. Every animation is a list of canvases.
export function buildSprites() {
  const S = CONFIG.pixelScale;
  const P = PIXELS;

  const sprites = {
    player: {
      idle: P.player.idle.map((f) => renderFrame(f, P.player.palette, S)),
      walk: P.player.walk.map((f) => renderFrame(f, P.player.palette, S)),
      shoot: P.player.shoot.map((f) => renderFrame(f, P.player.palette, S)),
      death: dissolveFrames(P.player.idle[0], P.player.palette, S, 5),
    },
    bullet: P.bullet.frames.map((f) => renderFrame(f, P.bullet.palette, S)),
  };

  for (const type of ['grunt', 'runner', 'brute']) {
    sprites[type] = {
      walk: P[type].walk.map((f) => renderFrame(f, P[type].palette, S)),
      death: dissolveFrames(P[type].walk[0], P[type].palette, S, 4),
    };
  }

  return sprites;
}
