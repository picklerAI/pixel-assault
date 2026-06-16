export class Animator {
  constructor(frames, frameDur, loop = true) {
    this.frames = frames;
    this.frameDur = frameDur;
    this.loop = loop;
    this.t = 0;
    this.i = 0;
    this.finished = false;
  }

  update(dt) {
    this.t += dt;
    while (this.t >= this.frameDur) {
      this.t -= this.frameDur;
      if (this.loop) {
        this.i = (this.i + 1) % this.frames.length;
      } else if (this.i < this.frames.length - 1) {
        this.i++;
      } else {
        this.finished = true;
      }
    }
  }

  reset() {
    this.t = 0;
    this.i = 0;
    this.finished = false;
  }

  current() {
    return this.frames[this.i];
  }

  done() {
    return this.finished;
  }
}
