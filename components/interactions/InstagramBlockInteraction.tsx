"use client";

import { useEffect } from "react";
import Swiper from "swiper";
import { Autoplay } from "swiper/modules";
import { gsap, isMobileViewport, type SplitText } from "@/lib/motion/gsap";
import { onHeaderReady } from "@/lib/motion/preloader-state";
import { splitLineReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds InstagramBlock from InstagramBlock.95499e99.js (used on / and /blog):
 * - Desktop mousemove parallax on .dog-card (divisor 25, duration 0.8)
 * - SplitText reveal on .inst-block__text-left and .inst-block__text-right
 * - Mobile Swiper continuous marquee (#instagram-slider, speed 2500, autoplay delay 0, loop)
 */
export default function InstagramBlockInteraction() {
  useEffect(() => {
    const instBlock = document.querySelector<HTMLElement>(".inst-block");
    if (!instBlock) return;

    const splits: SplitText[] = [];
    let mobSwiper: Swiper | null = null;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".dog-card"));

    const moveCards = (e: MouseEvent | WheelEvent) => {
      if (isMobileViewport()) return;
      const factor = 25;
      const halfW = instBlock.offsetWidth / 2;
      const halfH = instBlock.offsetHeight / 2;
      const dx = (e.clientX - halfW) / factor;
      const dy = (e.pageY - instBlock.offsetTop - halfH) / factor;
      cards.forEach((card) => {
        gsap.to(card, { x: dx, y: dy, duration: 0.8, overwrite: "auto" });
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      e.stopPropagation();
      moveCards(e);
    };

    const sliderEl = document.getElementById("instagram-slider");
    if (sliderEl && isMobileViewport()) {
      mobSwiper = new Swiper(sliderEl, {
        modules: [Autoplay],
        autoplay: { delay: 0 },
        slidesPerView: "auto",
        spaceBetween: 0,
        allowTouchMove: false,
        speed: 2500,
        loop: true,
      });
    }

    instBlock.addEventListener("mousemove", onMouseMove);
    instBlock.addEventListener("wheel", moveCards, { passive: true });

    const ctx = gsap.context(() => {});
    const unsubReady = onHeaderReady(() => {
      ctx.add(() => {
        splitLineReveal(".inst-block__text-left", {}, false, splits);
        splitLineReveal(".inst-block__text-right", {}, false, splits);
      });
    });

    return () => {
      unsubReady();
      instBlock.removeEventListener("mousemove", onMouseMove);
      instBlock.removeEventListener("wheel", moveCards);
      mobSwiper?.destroy(true, true);
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
