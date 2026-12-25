"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, isDesktopViewport } from "@/lib/motion/gsap";
import { initSmoothScroll } from "@/lib/motion/smooth-scroll";

/**
 * Page-wide setup ported from:
 * - entry.66570678.js (Lenis smooth scroll, --vh / --vw, WithDot .button-wrap hover)
 * - Footer.5339c41e.js (--left-footer-offset)
 */
export default function PageShellEffects() {
  useEffect(() => {
    const destroyLenis = initSmoothScroll();

    const docEl = document.documentElement;
    const setViewportVars = () => {
      docEl.style.setProperty("--vh", `${window.innerHeight}px`);
      docEl.style.setProperty("--vw", `${window.innerWidth}px`);
    };
    setViewportVars();

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        docEl.style.setProperty("--vh", `${window.innerHeight}px`);
        setFooterOffset();
        ScrollTrigger.refresh();
      }, 100);
    };
    window.addEventListener("resize", onResize);

    // Footer.5339c41e.js: set --left-footer-offset from .footer__top-right_right left edge
    const setFooterOffset = () => {
      const rightCol = document.querySelector<HTMLElement>(".footer__top-right_right");
      if (rightCol) {
        docEl.style.setProperty("--left-footer-offset", `${rightCol.getBoundingClientRect().left}px`);
      }
    };
    setFooterOffset();

    // Refresh ScrollTrigger once fonts and images settle
    const onLoad = () => {
      setFooterOffset();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoad);
    if (document.fonts && "ready" in document.fonts) {
      document.fonts.ready.then(() => {
        setFooterOffset();
        ScrollTrigger.refresh();
      });
    }

    // WithDot button hover effect (entry.66570678.js)
    const buttonCleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const buttons = Array.from(document.querySelectorAll<HTMLElement>(".button-wrap"));
      for (const btn of buttons) {
        const textEl = btn.querySelector<HTMLElement>(".button-wrap__text");
        const leftCircle = btn.querySelector<HTMLElement>(".left-circle");
        const rightCircle = btn.querySelector<HTMLElement>(".right-circle");
        if (!textEl || !leftCircle || !rightCircle) continue;

        const computeOffset = () => {
          const pad = 8;
          const halfDot = 4;
          return (btn.offsetWidth - textEl.offsetWidth) / 2 - halfDot - pad;
        };

        const initialOffset = computeOffset();
        if (Number.isFinite(initialOffset)) {
          rightCircle.style.right = `${initialOffset}px`;
        }

        const tl = gsap.timeline({ defaults: { duration: 0.15 }, paused: true });
        tl.to(rightCircle, { right: -12 });
        tl.to(leftCircle, { left: () => computeOffset() });

        const onEnter = () => {
          if (isDesktopViewport()) tl.restart();
        };
        const onLeave = () => {
          if (isDesktopViewport()) tl.reverse();
        };

        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mouseleave", onLeave);

        // CostWalking.b3a5743b.js: hovering .card-cost-walk__content triggers the button inside the same card
        const card = btn.closest<HTMLElement>(".card-cost-walk");
        const cardContent = card?.querySelector<HTMLElement>(".card-cost-walk__content");
        if (cardContent) {
          cardContent.addEventListener("mouseenter", onEnter);
          cardContent.addEventListener("mouseleave", onLeave);
        }

        buttonCleanups.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mouseleave", onLeave);
          if (cardContent) {
            cardContent.removeEventListener("mouseenter", onEnter);
            cardContent.removeEventListener("mouseleave", onLeave);
          }
          tl.kill();
        });
      }
    });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      buttonCleanups.forEach((fn) => fn());
      ctx.revert();
      destroyLenis();
    };
  }, []);

  return null;
}
