export class Input {
  constructor(canvas) {
    this.keys = new Set();      // currently held
    this.pressed = new Set();   // pressed since last endFrame()
    this.mouse = { x: 480, y: 320, down: false, clicked: false };

    window.addEventListener('keydown', (e) => {
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
        e.preventDefault();
      }
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));

    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      this.mouse.x = (e.clientX - r.left) * (canvas.width / r.width);
      this.mouse.y = (e.clientY - r.top) * (canvas.height / r.height);
    });
    canvas.addEventListener('mousedown', () => {
      this.mouse.down = true;
      this.mouse.clicked = true;
    });
    window.addEventListener('mouseup', () => { this.mouse.down = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  isDown(code) { return this.keys.has(code); }
  justPressed(code) { return this.pressed.has(code); }

  // Call once per update tick: one-shot events are consumed by the first tick that sees them.
  endFrame() {
    this.pressed.clear();
    this.mouse.clicked = false;
  }
}
