"use client";

import { useEffect } from "react";
import lottie from "lottie-web";
import { withBasePath } from "@/lib/base-path";
import { gsap, type SplitText } from "@/lib/motion/gsap";
import { onPageFirstAnim, onPageAnim } from "@/lib/motion/preloader-state";
import { splitLineReveal, fadeUpReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds MainPage hero animations & white-dog Lottie from index.d67f6018.js.
 */
export default function HeroInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    const dogContainer = document.getElementById("white-dog__anim");
    let anim: ReturnType<typeof lottie.loadAnimation> | null = null;

    if (dogContainer) {
      dogContainer.innerHTML = "";
      anim = lottie.loadAnimation({
        container: dogContainer,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: withBasePath("/Dog.json"),
      });
    }

    const ctx = gsap.context(() => {
      // Nothing runs until preloader reveals
    });

    const unsubFirst = onPageFirstAnim(() => {
      ctx.add(() => {
        const mm = gsap.matchMedia();
        mm.add("(max-width: 1024px)", () => {
          const tween = splitLineReveal(".mobile-title.h2", { stagger: 0.2 }, true, splits);
          tween?.then(() => {
            gsap.to(".mobile-title__letter", {
              rotate: -13,
              duration: 0.5,
              ease: "bounce.out",
            });
          });
          fadeUpReveal(".mobile__sub-title");
        });

        mm.add("(min-width: 1024px)", () => {
          const tween = splitLineReveal(".main-page__title", { stagger: 0.2 }, true, splits);
          tween?.then(() => {
            gsap.to(".bottom-title__letter", {
              rotate: -13,
              duration: 0.5,
              ease: "bounce.out",
            });
          });
          fadeUpReveal(".small_title", { delay: 0.75 }, true);
          gsap.fromTo(
            ".social-link.anim-show",
            { opacity: 0, yPercent: 50 },
            {
              opacity: 1,
              yPercent: 0,
              stagger: 0.2,
              ease: "power3.out",
              duration: 1.4,
            },
          );
        });
      });
    });

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        fadeUpReveal(".main-page__details-text");
      });
    });

    return () => {
      unsubFirst();
      unsubAnim();
      anim?.destroy();
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
