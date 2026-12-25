"use client";

import { useEffect } from "react";
import { gsap, type SplitText } from "@/lib/motion/gsap";
import { onPageFirstAnim, onPageAnim, onHeaderReady } from "@/lib/motion/preloader-state";
import { splitLineReveal, fadeUpReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds PricingPage, PriceList, and PriceService animations from pricing.c186fe60.js.
 */
export default function PricingInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {});

    const unsubFirst = onPageFirstAnim(() => {
      ctx.add(() => {
        splitLineReveal(".pricing__title", {}, true, splits);
        fadeUpReveal(".pricing__description", {}, true);
        fadeUpReveal(".pricing__sub-title", {}, true);
        gsap.to(".pricing__main-bg", {
          top: "-30%",
          duration: 0.8,
        });
        gsap.set(".price-item", { opacity: 1 });
        gsap.from(".price-item", {
          stagger: 0.1,
          ease: "power4.inOut",
          opacity: 0,
          duration: 1,
          y: 150,
        });
      });
    });

    const unsubReady = onHeaderReady(() => {
      ctx.add(() => {
        gsap.to(".price-circle", {
          scrollTrigger: {
            trigger: ".price-circle",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
          rotate: "+=360",
          ease: "none",
        });
      });
    });

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        document.querySelectorAll<HTMLElement>(".accordion__underline").forEach((line) => {
          gsap.to(line, {
            width: "100%",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: line,
              start: "top 95%",
            },
          });
        });
      });
    });

    return () => {
      unsubFirst();
      unsubReady();
      unsubAnim();
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
