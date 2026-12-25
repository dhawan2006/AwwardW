"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, isDesktopViewport, type SplitText } from "@/lib/motion/gsap";
import { onPageAnim, onHeaderReady } from "@/lib/motion/preloader-state";
import { splitLineReveal, revertSplits } from "@/lib/motion/text-reveal";

const SLIDE_TITLES = ["dog walking", "pet visits", "overnight care"];

/**
 * Rebuilds OurServices section from index.d67f6018.js:
 * - Auto-advancing progress bar (5s, repeatDelay 0.5s) cycling slides 1 -> 2 -> 3
 * - Slide buttons (.toy-wrap, .btn-slide__mob.prev/next)
 * - Rotating orbital toy icons ring on desktop
 * - Mousemove parallax on .our-services__decor-ball while section is in view
 * - Title line reveals for .our-services__title and .how-works__how-works
 */
export default function OurServicesInteraction() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>(".our-services");
    if (!section) return;

    const splits: SplitText[] = [];
    let currentSlide = 1;
    let rotationStep = 1;
    const progress = { value: 0 };
    let progressTween: gsap.core.Tween | null = null;
    let resetTween: gsap.core.Tween | null = null;

    const numSpan = section.querySelector<HTMLElement>(".slide-num__wrap span");
    const titleEl = section.querySelector<HTMLElement>(".walking-slide__title");
    const progressFill = section.querySelector<HTMLElement>(".progress-line__fill");
    const iconsWrap = section.querySelector<HTMLElement>(".services__slider-icons-wrap");
    const decorBall = section.querySelector<HTMLElement>(".our-services__decor-ball");
    const imgEls = [
      section.querySelector<HTMLElement>(".page-our-services-image"),
      section.querySelector<HTMLElement>(".page-our-services-image-2"),
      section.querySelector<HTMLElement>(".page-our-services-image-3"),
    ];
    const hiddenToys = {
      first: section.querySelector<HTMLElement>(".hidden_toy.first"),
      second: section.querySelector<HTMLElement>(".hidden_toy.second"),
      third: section.querySelector<HTMLElement>(".hidden_toy.third"),
    };

    const renderProgress = () => {
      if (!progressFill) return;
      progressFill.classList.toggle("start", !progress.value);
      progressFill.style.transform = `scaleX(${progress.value}%)`;
    };

    const swapOutsideToy = () => {
      const toyButtons = Array.from(section.querySelectorAll<HTMLElement>(".toy-wrap"));
      const offscreen = toyButtons.filter((el) => el.getBoundingClientRect().left > window.innerWidth);
      if (!offscreen.length) return;
      const source =
        currentSlide === 1 ? hiddenToys.third : currentSlide === 2 ? hiddenToys.first : hiddenToys.second;
      if (!source) return;
      const clone = source.cloneNode(true) as HTMLElement;
      gsap.set(clone, {
        autoAlpha: 1,
        position: "relative",
        rotate: rotationStep * -90,
      });
      offscreen[0].innerHTML = "";
      offscreen[0].appendChild(clone);
    };

    const rotateIcons = () => {
      if (!iconsWrap) return;
      const allToys = section.querySelectorAll<HTMLElement>(".toys-wrap");
      const tl = gsap.timeline({ defaults: { duration: 0.7 } });
      tl.to(iconsWrap, { rotate: rotationStep * 90 });
      tl.to(
        allToys,
        {
          rotate: rotationStep * -90,
          onComplete: () => {
            rotationStep += 1;
            swapOutsideToy();
          },
        },
        "<",
      );
    };

    const applySlide = (nextSlide: number, animateRing = true) => {
      currentSlide = nextSlide;
      if (numSpan) numSpan.textContent = String(currentSlide);
      if (titleEl) titleEl.textContent = ` ${SLIDE_TITLES[currentSlide - 1]} `;
      imgEls.forEach((img, idx) => {
        img?.classList.toggle("active", idx === currentSlide - 1);
      });
      if (animateRing && isDesktopViewport()) {
        rotateIcons();
      }
    };

    const startProgressLoop = () => {
      progressTween?.kill();
      resetTween?.kill();
      progress.value = 0;
      renderProgress();
      progressTween = gsap.fromTo(
        progress,
        { value: 0 },
        {
          value: 100,
          roundProps: "value",
          duration: 5,
          ease: "none",
          repeat: -1,
          repeatDelay: 0.5,
          onUpdate() {
            renderProgress();
            if (progress.value === 100 && !resetTween?.isActive()) {
              resetTween = gsap.to(progress, {
                value: 0,
                duration: 0.8,
                delay: 0.2,
                roundProps: "value",
                onUpdate: renderProgress,
              });
            }
          },
          onRepeat() {
            applySlide(currentSlide < 3 ? currentSlide + 1 : 1, true);
          },
        },
      );
    };

    const goSlide = (prev = false) => {
      progressTween?.kill();
      const next = prev ? (currentSlide > 1 ? currentSlide - 1 : 3) : currentSlide < 3 ? currentSlide + 1 : 1;
      applySlide(next, true);
      startProgressLoop();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!decorBall) return;
      const rect = decorBall.getBoundingClientRect();
      const x = (e.clientX - rect.x) / 30;
      const y = (e.clientY - rect.y) / 30;
      gsap.to(decorBall, { x, y, duration: 1, overwrite: "auto" });
    };

    const toyButtons = Array.from(section.querySelectorAll<HTMLButtonElement>(".toy-wrap"));
    const onToyClick = (e: Event) => {
      e.stopPropagation();
      goSlide(false);
    };
    toyButtons.forEach((btn) => btn.addEventListener("click", onToyClick));

    const prevMobBtn = section.querySelector<HTMLButtonElement>(".btn-slide__mob.prev");
    const nextMobBtn = section.querySelector<HTMLButtonElement>(".btn-slide__mob.next");
    const onPrevClick = () => goSlide(true);
    const onNextClick = () => goSlide(false);
    prevMobBtn?.addEventListener("click", onPrevClick);
    nextMobBtn?.addEventListener("click", onNextClick);

    const ctx = gsap.context(() => {});

    const unsubReady = onHeaderReady(() => {
      ctx.add(() => {
        if (isDesktopViewport()) {
          ScrollTrigger.create({
            trigger: ".our-services",
            start: "top bottom",
            end: "bottom center",
            onEnter: () => window.addEventListener("mousemove", onMouseMove),
            onEnterBack: () => window.addEventListener("mousemove", onMouseMove),
            onLeave: () => window.removeEventListener("mousemove", onMouseMove),
            onLeaveBack: () => window.removeEventListener("mousemove", onMouseMove),
          });
        }
        startProgressLoop();
      });
    });

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        splitLineReveal(".our-services__title", {}, false, splits);
        splitLineReveal(".how-works__how-works", {}, false, splits);
      });
    });

    return () => {
      unsubReady();
      unsubAnim();
      progressTween?.kill();
      resetTween?.kill();
      window.removeEventListener("mousemove", onMouseMove);
      toyButtons.forEach((btn) => btn.removeEventListener("click", onToyClick));
      prevMobBtn?.removeEventListener("click", onPrevClick);
      nextMobBtn?.removeEventListener("click", onNextClick);
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
