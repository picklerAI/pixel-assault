import { CONFIG } from '../config.js';

const FONT = '"Press Start 2P", monospace';
const C = CONFIG.colors;

export function drawHud(ctx, game) {
  const { player, spawner } = game;

  // Health bar (top-left), segmented retro style.
  const barX = 20, barY = 20, barW = 220, barH = 18;
  ctx.fillStyle = C.hpBack;
  ctx.fillRect(barX - 2, barY - 2, barW + 4, barH + 4);
  ctx.fillStyle = C.hpFill;
  ctx.fillRect(barX, barY, barW * (player.hp / player.maxHp), barH);
  // segment dividers
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let i = 1; i < 10; i++) {
    ctx.fillRect(barX + (barW / 10) * i, barY, 2, barH);
  }
  ctx.font = `8px ${FONT}`;
  ctx.fillStyle = C.hudText;
  ctx.textAlign = 'left';
  ctx.fillText(`HP ${Math.ceil(player.hp)}`, barX, barY + barH + 14);

  // Score (top-right).
  ctx.textAlign = 'right';
  ctx.font = `12px ${FONT}`;
  ctx.fillText(`SCORE ${game.score}`, CONFIG.width - 20, 34);

  // Level + wave (top-center).
  ctx.textAlign = 'center';
  ctx.font = `10px ${FONT}`;
  ctx.fillStyle = C.hudMuted;
  const lvl = spawner.level;
  ctx.fillText(
    `${lvl.name} — WAVE ${Math.min(spawner.waveIndex + 1, lvl.waves.length)}/${lvl.waves.length}`,
    CONFIG.width / 2, 34
  );

  // Enemies remaining in current wave.
  const remaining = spawner.queue.length + game.enemies.filter((e) => !e.dying).length;
  ctx.fillText(`ENEMIES ${remaining}`, CONFIG.width / 2, 52);
}
