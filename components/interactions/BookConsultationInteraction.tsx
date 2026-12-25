"use client";

import { useEffect } from "react";
import { gsap, type SplitText } from "@/lib/motion/gsap";
import { onPageAnim } from "@/lib/motion/preloader-state";
import { splitLineReveal, fadeUpReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds BookConsultation section from index.d67f6018.js:
 * - SplitText reveal on .book-consult__title
 * - Fade up on .book-consult__description (delay 0.05)
 * - Mousemove parallax on .decor__yellow-ball on desktop
 */
export default function BookConsultationInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {});

    const onMouseMove = (e: MouseEvent) => {
      const dx = ((e.clientX / window.innerWidth) * 100 - 50) / 5;
      const dy = ((e.clientY / window.innerHeight) * 100 - 50) / 5;
      const balls = document.querySelectorAll<HTMLElement>(".decor__yellow-ball");
      balls.forEach((ball, idx) => {
        const sign = idx % 2 ? 1 : -1;
        gsap.to(ball, {
          duration: 1.6,
          xPercent: dx * sign + idx * (idx % 2 ? 2 : -2),
          yPercent: dy * sign + idx * (idx % 2 ? 2 : -2),
          overwrite: "auto",
        });
      });
    };

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        splitLineReveal(".book-consult__title", {}, false, splits);
        fadeUpReveal(".book-consult__description", { delay: 0.05 });
      });
      if (window.innerWidth >= 1024) {
        window.addEventListener("mousemove", onMouseMove);
      }
    });

    return () => {
      unsubAnim();
      window.removeEventListener("mousemove", onMouseMove);
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
