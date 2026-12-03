// Tiny "page is revealed" signal: the loader flips it once it starts fading out, and the hero
// entrance timeline waits for it so the intro is never played behind the overlay.
let ready = false;
const listeners = new Set();

export const isAppReady = () => ready;

export function onAppReady(cb) {
  if (ready) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function markAppReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}
