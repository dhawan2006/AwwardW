import { gsap, SplitText, ensureGsapRegistered } from "@/lib/motion/gsap";

const createdSplits: SplitText[] = [];

export function revertSplits(splits: SplitText[]) {
  for (const s of splits) {
    try {
      s.revert();
    } catch {
      // ignore if already reverted
    }
  }
}

export function splitLineReveal(
  selector: string | Element | NodeListOf<Element>,
  vars: gsap.TweenVars = {},
  immediate = false,
  trackSplits?: SplitText[],
): gsap.core.Tween | undefined {
  ensureGsapRegistered();
  const elements =
    typeof selector === "string"
      ? Array.from(document.querySelectorAll<HTMLElement>(selector))
      : selector instanceof Element
        ? [selector as HTMLElement]
        : (Array.from(selector) as HTMLElement[]);

  if (!elements.length) return undefined;

  const isVisible = elements[0].getBoundingClientRect().top <= window.innerHeight;
  if (isVisible) {
    gsap.set(elements, { opacity: 1 });
  }

  const outerSplit = new SplitText(elements, {
    type: "lines",
    linesClass: "text-line-wrap",
  });
  const innerSplit = new SplitText(outerSplit.lines, {
    type: "lines",
  });

  if (trackSplits) {
    trackSplits.push(innerSplit, outerSplit);
  } else {
    createdSplits.push(innerSplit, outerSplit);
  }

  const lines = innerSplit.lines;
  const outerLines = outerSplit.lines;

  const baseVars: gsap.TweenVars = {
    yPercent: 100,
    transformOrigin: "left",
    stagger: 0.15,
    duration: 0.8,
    rotate: 30,
    clearProps: "all",
    ease: "power4.out",
    onComplete() {
      gsap.set(outerLines, { overflow: "unset" });
    },
  };

  if (immediate) {
    return gsap.from(lines, {
      ...baseVars,
      ...vars,
    });
  }

  return gsap.from(lines, {
    ...baseVars,
    delay: 0.1,
    ...(!isVisible && {
      scrollTrigger: {
        start: "top bottom",
        trigger: elements[0],
      },
    }),
    ...vars,
  });
}

export function fadeUpReveal(
  selector: string | Element | NodeListOf<Element>,
  vars: gsap.TweenVars = {},
  setOpacity = false,
): gsap.core.Tween | undefined {
  ensureGsapRegistered();
  const elements =
    typeof selector === "string"
      ? Array.from(document.querySelectorAll<HTMLElement>(selector))
      : selector instanceof Element
        ? [selector as HTMLElement]
        : (Array.from(selector) as HTMLElement[]);

  if (!elements.length) return undefined;

  if (setOpacity) {
    gsap.set(elements, { opacity: 1 });
  }
  gsap.set(elements, { willChange: "transform, opacity" });

  return gsap.from(elements, {
    scrollTrigger: {
      start: "top bottom",
      trigger: elements[0],
    },
    duration: 1.2,
    yPercent: 28,
    opacity: 0,
    ease: "power2.out",
    ...vars,
  });
}
