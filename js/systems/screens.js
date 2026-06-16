import { CONFIG } from '../config.js';

const FONT = '"Press Start 2P", monospace';
const C = CONFIG.colors;
const CX = CONFIG.width / 2;
const CY = CONFIG.height / 2;

function blink(time, period = 1) {
  return time % period < period * 0.6;
}

function text(ctx, str, x, y, size, color) {
  ctx.font = `${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(str, x, y);
}

export function drawMenu(ctx, game) {
  // Title with a chunky drop shadow.
  text(ctx, 'PIXEL ASSAULT', CX + 4, CY - 96, 40, '#1e2240');
  text(ctx, 'PIXEL ASSAULT', CX, CY - 100, 40, C.accent);
  text(ctx, 'a retro top-down shooter', CX, CY - 56, 10, C.hudMuted);

  if (blink(game.time)) {
    text(ctx, 'PRESS ENTER OR CLICK TO START', CX, CY + 30, 14, C.hudText);
  }

  text(ctx, 'WASD - MOVE', CX, CY + 100, 9, C.hudMuted);
  text(ctx, 'MOUSE - AIM    CLICK - SHOOT', CX, CY + 122, 9, C.hudMuted);
  text(ctx, 'P - PAUSE    M - MUTE', CX, CY + 144, 9, C.hudMuted);

  if (game.bestScore > 0) {
    text(ctx, `BEST ${game.bestScore}`, CX, CY + 190, 10, C.danger);
  }
}

export function drawPause(ctx) {
  ctx.fillStyle = 'rgba(10, 10, 18, 0.7)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
  text(ctx, 'PAUSED', CX, CY - 10, 28, C.hudText);
  text(ctx, 'PRESS P TO RESUME', CX, CY + 30, 10, C.hudMuted);
}

export function drawTransition(ctx, game) {
  ctx.fillStyle = 'rgba(10, 10, 18, 0.6)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
  text(ctx, `${game.spawner.level.name} COMPLETE`, CX, CY - 30, 22, C.accent);
  text(ctx, `SCORE ${game.score}`, CX, CY + 10, 12, C.hudText);
  if (blink(game.time)) {
    text(ctx, 'GET READY...', CX, CY + 56, 10, C.hudMuted);
  }
}

export function drawGameOver(ctx, game) {
  ctx.fillStyle = 'rgba(10, 10, 18, 0.75)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
  text(ctx, 'GAME OVER', CX, CY - 40, 32, C.danger);
  text(ctx, `SCORE ${game.score}`, CX, CY + 8, 12, C.hudText);
  text(ctx, `REACHED ${game.spawner.level.name}`, CX, CY + 34, 10, C.hudMuted);
  if (blink(game.time)) {
    text(ctx, 'PRESS ENTER FOR MENU', CX, CY + 86, 10, C.hudText);
  }
}

export function drawWin(ctx, game) {
  ctx.fillStyle = 'rgba(10, 10, 18, 0.75)';
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
  text(ctx, 'YOU WIN!', CX, CY - 40, 32, C.accent);
  text(ctx, `FINAL SCORE ${game.score}`, CX, CY + 8, 12, C.hudText);
  text(ctx, 'ALL LEVELS CLEARED', CX, CY + 34, 10, C.hudMuted);
  if (blink(game.time)) {
    text(ctx, 'PRESS ENTER FOR MENU', CX, CY + 86, 10, C.hudText);
  }
}
