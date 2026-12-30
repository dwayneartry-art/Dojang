// Runs on the audio thread: passes raw microphone samples (every channel) to the app in ~60 ms pieces.
class Tap extends AudioWorkletProcessor {
  constructor() { super(); this.buf = []; this.n = 0; }
  process(inputs) {
    const chs = inputs[0]; if (!chs.length) return true;
    if (this.buf.length !== chs.length) { this.buf = chs.map(() => new Float32Array(3072)); this.n = 0; }
    chs.forEach((c, k) => this.buf[k].set(c, this.n)); this.n += chs[0].length;
    if (this.n >= 3072) { this.port.postMessage(this.buf.map(b => b.slice())); this.n = 0; }
    return true;
  }
}
registerProcessor('tap', Tap);
