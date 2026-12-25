type Listener = () => void;

let preloaderDone = false;
let animateWhilePreloader = false;
let navigationReady = true;

const preloaderListeners = new Set<Listener>();
const animateWhileListeners = new Set<Listener>();

export function isPreloaderDone(): boolean {
  return preloaderDone;
}

export function shouldAnimateWhilePreloader(): boolean {
  return animateWhilePreloader;
}

export function isNavigationReady(): boolean {
  return navigationReady;
}

export function resetPreloaderState() {
  preloaderDone = false;
  animateWhilePreloader = false;
  navigationReady = true;
}

export function setAnimateWhilePreloader(value: boolean) {
  if (animateWhilePreloader === value) return;
  animateWhilePreloader = value;
  if (value) {
    animateWhileListeners.forEach((fn) => fn());
  }
}

export function setPreloaderDone(value: boolean) {
  if (preloaderDone === value) return;
  preloaderDone = value;
  if (value) {
    preloaderListeners.forEach((fn) => fn());
  }
}

/**
 * Mirrors Nuxt's useShowPageAnimFirst:
 * - if preloader already done, runs after 300ms
 * - otherwise runs as soon as animateWhilePreloader becomes true
 */
export function onPageFirstAnim(cb: () => void): () => void {
  if (preloaderDone) {
    const timer = window.setTimeout(cb, 300);
    return () => window.clearTimeout(timer);
  }
  if (animateWhilePreloader) {
    cb();
    return () => {};
  }
  let called = false;
  const run = () => {
    if (called) return;
    called = true;
    cb();
  };
  animateWhileListeners.add(run);
  return () => {
    animateWhileListeners.delete(run);
  };
}

/**
 * Mirrors Nuxt's useShowPageAnim:
 * - if preloader already done and navigation ready, runs immediately
 * - otherwise runs as soon as animateWhilePreloader becomes true
 */
export function onPageAnim(cb: () => void): () => void {
  if (preloaderDone && navigationReady) {
    cb();
    return () => {};
  }
  if (animateWhilePreloader) {
    cb();
    return () => {};
  }
  let called = false;
  const run = () => {
    if (called) return;
    called = true;
    cb();
  };
  animateWhileListeners.add(run);
  return () => {
    animateWhileListeners.delete(run);
  };
}

/**
 * Mirrors Header's _1 hook:
 * runs once preloader completes (or immediately if already done).
 */
export function onHeaderReady(cb: () => void): () => void {
  if (preloaderDone && navigationReady) {
    cb();
    return () => {};
  }
  let called = false;
  const run = () => {
    if (called) return;
    called = true;
    cb();
  };
  preloaderListeners.add(run);
  return () => {
    preloaderListeners.delete(run);
  };
}
