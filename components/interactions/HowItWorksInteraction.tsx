"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { gsap, ScrollTrigger, isDesktopViewport, type SplitText } from "@/lib/motion/gsap";
import { onPageAnim, onHeaderReady } from "@/lib/motion/preloader-state";
import { splitLineReveal, fadeUpReveal, revertSplits } from "@/lib/motion/text-reveal";

const CARD_TARGETS = [
  { id: 1, cardSel: ".wrap-process-card.how-it-works-box", triggerSel: ".how-it-works-box-9", top: 48, rotate: "-3.077deg" },
  { id: 2, cardSel: ".wrap-process-card.how-it-works-box-3", triggerSel: ".how-it-works-box-10", top: 76, rotate: "-1.206deg" },
  { id: 3, cardSel: ".wrap-process-card.how-it-works-box-5", triggerSel: ".how-it-works-box-11", top: 114, rotate: "-4.402deg" },
  { id: 4, cardSel: ".wrap-process-card.how-it-works-box-7", triggerSel: ".how-it-works-box-12", top: 140, rotate: "6.321deg" },
];

/**
 * Rebuilds HowItWorks section from index.d67f6018.js:
 * - Desktop: scrubbed card stack animation triggered by .how-it-works-box-9..12 + .circle-label active & parallax
 * - Mobile: Swiper slider for cards + title/desc reveals
 */
export default function HowItWorksInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    let mobSwiper: Swiper | null = null;
    const labels = Array.from(document.querySelectorAll<HTMLElement>(".circle-label"));

    const setActiveLabel = (activeId: number) => {
      labels.forEach((label) => {
        const text = label.querySelector(".circle-label__text")?.textContent?.trim();
        label.classList.toggle("active", text === String(activeId));
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      const dx = ((e.clientX / window.innerWidth) * 100 - 50) / 2;
      const dy = ((e.clientY / window.innerHeight) * 100 - 50) / 2;
      labels.forEach((label, idx) => {
        const sign = idx % 2 ? 1 : -1;
        gsap.to(label, {
          duration: 1.6,
          xPercent: dx * sign,
          yPercent: dy * sign,
          overwrite: "auto",
        });
      });
    };

    const swiperEl = document.querySelector<HTMLElement>(".how-works__slider-wrap .swiper");
    if (swiperEl) {
      mobSwiper = new Swiper(swiperEl, {
        speed: 800,
        spaceBetween: 10,
        slidesPerView: "auto",
        centeredSlides: true,
      });
    }

    const ctx = gsap.context(() => {});

    const unsubReady = onHeaderReady(() => {
      if (!isDesktopViewport()) return;
      ctx.add(() => {
        CARD_TARGETS.forEach(({ id, cardSel, triggerSel, top, rotate }) => {
          gsap.to(cardSel, {
            scrollTrigger: {
              trigger: triggerSel,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
              onEnter: () => setActiveLabel(id),
              onLeaveBack: () => setActiveLabel(id - 1),
            },
            top,
            rotate,
          });
        });

        ScrollTrigger.create({
          trigger: ".plash-move-cards",
          start: "top bottom",
          end: "bottom top",
          onEnter: () => window.addEventListener("mousemove", onMouseMove),
          onLeave: () => window.removeEventListener("mousemove", onMouseMove),
          onEnterBack: () => window.addEventListener("mousemove", onMouseMove),
          onLeaveBack: () => window.removeEventListener("mousemove", onMouseMove),
        });
      });
    });

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        const mm = gsap.matchMedia();
        mm.add("(max-width: 1024px)", () => {
          splitLineReveal(".how-works__title-mob", {}, false, splits);
          fadeUpReveal(".how-works__mob-desc");
        });
        mm.add("(min-width: 1024px)", () => {
          fadeUpReveal(".how-works__description");
        });
      });
    });

    return () => {
      unsubReady();
      unsubAnim();
      mobSwiper?.destroy(true, true);
      window.removeEventListener("mousemove", onMouseMove);
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
