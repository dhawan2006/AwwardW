import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function ensureGsapRegistered() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("my-ease", "0.24, 1, 0.36, 1");
  registered = true;
}

if (typeof window !== "undefined") {
  ensureGsapRegistered();
}

export function isDesktopViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}

export function isMobileViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 1024;
}

export { gsap, ScrollTrigger, SplitText, CustomEase };
