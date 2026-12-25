"use client";

import { useEffect } from "react";
import { gsap, type SplitText } from "@/lib/motion/gsap";
import { onPageAnim } from "@/lib/motion/preloader-state";
import { splitLineReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds CostOfWalking section from index.d67f6018.js:
 * - SplitText reveal on .cost-of-walking__title-part
 * - Card entrance animations (desktop staggered, mobile individual)
 */
export default function CostOfWalkingInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {});

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        splitLineReveal(".cost-of-walking__title-part", {}, false, splits);
        const mm = gsap.matchMedia();

        mm.add("(max-width: 1024px)", () => {
          document.querySelectorAll<HTMLElement>(".cost-of-walking__card").forEach((card) => {
            gsap.from(card, {
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
              },
              y: 40,
              opacity: 0,
              duration: 0.6,
            });
          });
        });

        mm.add("(min-width: 1024px)", () => {
          gsap.from(".cost-of-walking__card", {
            scrollTrigger: {
              trigger: ".cost-of-walking__cards-wrap",
              start: "top 97%",
            },
            stagger: 0.05,
            ease: "power2.out",
            opacity: 0.8,
            duration: 1.2,
            clearProps: "all",
            y: 150,
          });
        });
      });
    });

    return () => {
      unsubAnim();
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
