"use client";

import { useEffect } from "react";
import { gsap, isMobileViewport } from "@/lib/motion/gsap";
import { lockScroll } from "@/lib/motion/smooth-scroll";
import {
  isPreloaderDone,
  setAnimateWhilePreloader,
  setPreloaderDone,
} from "@/lib/motion/preloader-state";

/**
 * Rebuilds CommonPreloader from entry.66570678.js.
 * - Desktop (>= 1024px): title & description slide in, ball follows cursor, click bounces ball & expands #circle-mask.
 * - Mobile (< 1024px): counter runs 0% -> 100% over 3s, waits 0.5s, expands #circle-mask automatically.
 */
export default function PreloaderInteraction() {
  useEffect(() => {
    const preloader = document.querySelector<HTMLElement>(".preloader");
    if (!preloader) {
      setAnimateWhilePreloader(true);
      setPreloaderDone(true);
      lockScroll(false);
      return;
    }

    // Already dismissed during this SPA session
    if (isPreloaderDone()) {
      preloader.style.display = "none";
      lockScroll(false);
      return;
    }

    preloader.style.display = "";
    preloader.removeAttribute("data-hidden");
    lockScroll(true);

    const mobile = isMobileViewport();
    const pointer = { x: 0, y: 0 };
    const progress = { value: 0 };
    let dismissed = false;
    let animateTimer: number | null = null;
    let mobileAutoTimer: number | null = null;

    const titleMob = preloader.querySelector<HTMLElement>(".preloader__title-mob");
    const circleMask = preloader.querySelector<SVGCircleElement>("#circle-mask");
    const ballWrap = preloader.querySelector<HTMLElement>(".preloader__ball-wrap");
    const contentWrap = preloader.querySelector<HTMLElement>(".preloader__content-wrap");

    if (circleMask) {
      circleMask.setAttribute("r", "0");
      circleMask.setAttribute("cx", "50%");
      circleMask.setAttribute("cy", "50%");
    }

    const onMouseMove = (e: MouseEvent) => {
      if (dismissed || mobile) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const isMob = isMobileViewport();
      if (ballWrap) {
        gsap.to(ballWrap, {
          x: pointer.x + 20,
          y: pointer.y + 20,
          duration: 0.5,
          overwrite: "auto",
        });
      }
      if (circleMask) {
        gsap.to(circleMask, {
          attr: {
            cx: pointer.x - (isMob ? 0 : 27),
            cy: pointer.y,
          },
          overwrite: "auto",
        });
      }
    };

    const revealDesktop = () => {
      if (dismissed || mobile) return;
      dismissed = true;
      window.removeEventListener("mousemove", onMouseMove);

      if (!pointer.x && !pointer.y) {
        pointer.x = window.innerWidth / 2;
        pointer.y = window.innerHeight / 2;
      }

      const tl = gsap.timeline({ defaults: { duration: 0.6 } });
      if (contentWrap) {
        tl.to(contentWrap, {
          xPercent: -30,
          opacity: 0,
          duration: 0.4,
        });
      }
      if (ballWrap) {
        tl.to(
          ballWrap,
          {
            scale: 1,
            duration: 1.2,
            x: pointer.x - 54,
            y: pointer.y - 27,
            ease: "bounce.out",
          },
          "<",
        );
        tl.to(
          ballWrap,
          {
            duration: 0.3,
            opacity: 0,
            delay: 0.05,
            scale: 0,
          },
          "<+=0.9",
        );
      }
      if (circleMask) {
        tl.to(circleMask, {
          attr: { r: 1800 },
          duration: 1.3,
          ease: "power2.inOut",
          onStart() {
            animateTimer = window.setTimeout(() => {
              setAnimateWhilePreloader(true);
            }, 400);
          },
          onComplete() {
            setPreloaderDone(true);
            preloader.style.display = "none";
            lockScroll(false);
          },
        });
      }
    };

    const revealMobile = () => {
      if (dismissed) return;
      dismissed = true;
      const tl = gsap.timeline({ defaults: { duration: 0.6 } });
      if (contentWrap) {
        tl.to(contentWrap, {
          xPercent: -30,
          opacity: 0,
          duration: 0.4,
        });
      }
      if (circleMask) {
        tl.to(circleMask, {
          attr: { r: 1000 },
          duration: 1.3,
          ease: "power2.inOut",
          onStart() {
            animateTimer = window.setTimeout(() => {
              setAnimateWhilePreloader(true);
            }, 400);
          },
          onComplete() {
            setPreloaderDone(true);
            preloader.style.display = "none";
            lockScroll(false);
          },
        });
      }
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        const tl = gsap.timeline();
        tl.fromTo(
          ".preloader__title",
          {
            x: "-150%",
            transform: "translate(-50%, -50%)",
            opacity: 0,
          },
          {
            duration: 0.7,
            opacity: 1,
            transform: "translate(-50%, -50%)",
            x: "-50%",
          },
        );
        tl.fromTo(
          ".preloader__description",
          {
            opacity: 0,
            xPercent: -150,
          },
          {
            duration: 0.7,
            opacity: 1,
            xPercent: 0,
          },
          "<+=0.25",
        );
      });

      mm.add("(max-width: 1024px)", () => {
        const tl = gsap.timeline();
        tl.fromTo(
          ".preloader__title-mob",
          {
            x: "-150%",
            transform: "translate(-50%, -50%)",
            opacity: 0,
          },
          {
            duration: 0.7,
            opacity: 1,
            transform: "translate(-50%, -50%)",
            x: "-50%",
          },
        );
        tl.to(
          ".preloader__description",
          {
            duration: 0.7,
            opacity: 1,
            x: 0,
          },
          "<+=0.15",
        );
        tl.to(progress, {
          roundProps: "value",
          value: 100,
          ease: "none",
          duration: 3,
          onUpdate() {
            if (titleMob) {
              titleMob.textContent = `loading ${Math.round(progress.value)}%`;
            }
          },
          onComplete() {
            mobileAutoTimer = window.setTimeout(() => {
              revealMobile();
            }, 500);
          },
        });
      });
    }, preloader);

    if (!mobile) {
      window.addEventListener("mousemove", onMouseMove);
    }
    preloader.addEventListener("click", revealDesktop, { once: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      preloader.removeEventListener("click", revealDesktop);
      if (animateTimer) window.clearTimeout(animateTimer);
      if (mobileAutoTimer) window.clearTimeout(mobileAutoTimer);
      ctx.revert();
    };
  }, []);

  return null;
}
