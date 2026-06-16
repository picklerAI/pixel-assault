// Circle-circle collision using squared distance (no sqrt).
export function overlap(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const r = a.radius + b.radius;
  return dx * dx + dy * dy <= r * r;
}

// Resolve all gameplay collisions for one tick. Naive O(n*m) is fine at this scale.
export function resolveCollisions(game) {
  const { bullets, enemies, player } = game;

  for (const bullet of bullets) {
    if (bullet.dead) continue;
    for (const enemy of enemies) {
      if (enemy.dying || enemy.dead) continue;
      if (overlap(bullet, enemy)) {
        bullet.dead = true;
        game.particles.blood(bullet.x, bullet.y, bullet.angle);
        const killed = enemy.takeDamage(bullet.damage);
        if (killed) {
          game.onEnemyKilled(enemy);
        } else {
          game.audio.enemyHit();
        }
        break;
      }
    }
  }

  if (!player.dead) {
    for (const enemy of enemies) {
      if (enemy.dying || enemy.dead) continue;
      if (overlap(enemy, player) && enemy.tryAttack()) {
        player.hit(enemy.damage, game);
      }
    }
  }
}
