import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, ensureGsapRegistered } from "@/lib/motion/gsap";

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let refCount = 0;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function initSmoothScroll(): () => void {
  if (typeof window === "undefined") return () => {};
  ensureGsapRegistered();

  refCount += 1;
  if (!lenisInstance) {
    const lenis = new Lenis({
      duration: 1.2,
      orientation: "vertical",
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    lenisInstance = lenis;
    tickerCallback = raf;
    (window as unknown as { lenis?: Lenis }).lenis = lenis;
  }

  return () => {
    refCount = Math.max(0, refCount - 1);
    if (refCount === 0 && lenisInstance) {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      lenisInstance.off("scroll", ScrollTrigger.update);
      lenisInstance.destroy();
      lenisInstance = null;
      delete (window as unknown as { lenis?: Lenis }).lenis;
    }
  };
}

export function lockScroll(locked: boolean) {
  if (typeof document === "undefined") return;
  if (locked) {
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    lenisInstance?.stop();
  } else {
    document.body.style.overflow = "auto";
    document.body.style.touchAction = "unset";
    lenisInstance?.start();
  }
}
