// Equal timestamps run in insertion order, including response/deadline ties.
export class Clock {
  now = 0;
  #tasks = new Set();
  get pending() { return this.#tasks.size; }
  schedule(delay, action) {
    if (!Number.isSafeInteger(delay) || delay < 0) throw new RangeError('تأخیر نامعتبر');
    const task = { at: this.now + delay, action };
    this.#tasks.add(task);
    return () => this.#tasks.delete(task);
  }
  tick() {
    const next = [...this.#tasks].sort((a, b) => a.at - b.at)[0];
    if (!next) throw new Error('رویدادی باقی نمانده است');
    this.#tasks.delete(next);
    this.now = next.at;
    next.action();
  }
  advance(ms) {
    let reached = false;
    this.schedule(ms, () => { reached = true; });
    while (!reached) this.tick();
  }
}
