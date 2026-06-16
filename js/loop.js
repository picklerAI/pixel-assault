// Fixed-timestep loop: physics runs at exactly 60Hz regardless of display rate.
export function startLoop(game) {
  const STEP = 1 / 60;
  let last = performance.now();
  let acc = 0;

  function frame(now) {
    acc += Math.min((now - last) / 1000, 0.25); // clamp to avoid spiral of death
    last = now;
    while (acc >= STEP) {
      game.update(STEP);
      acc -= STEP;
    }
    game.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
