"use client";

import { useEffect } from "react";
import { gsap, type SplitText } from "@/lib/motion/gsap";
import { onPageFirstAnim } from "@/lib/motion/preloader-state";
import { splitLineReveal, revertSplits } from "@/lib/motion/text-reveal";

/**
 * Rebuilds BlogPage entrance & select dropdown behavior from index.dc646724.js.
 */
export default function BlogInteraction() {
  useEffect(() => {
    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {});

    const unsubFirst = onPageFirstAnim(() => {
      ctx.add(() => {
        splitLineReveal(".blog__title", {}, true, splits);
        splitLineReveal(".blog__filter-wrap", {}, true, splits);
        gsap.from(".show-tab-anim", {
          x: -40,
          opacity: 0,
          stagger: 0.15,
          duration: 0.6,
        });
        gsap.set(".article-wrap", { opacity: 1 });
        gsap.from(".article-wrap", {
          y: 200,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          onComplete() {
            document.querySelectorAll<HTMLElement>(".article-wrap.first-load").forEach((el) => {
              el.classList.remove("first-load");
            });
          },
        });
      });
    });

    // CommonSelect dropdown toggle (.select -> .is-open) + client-side sorting
    const selectCleanups: Array<() => void> = [];
    const selects = Array.from(document.querySelectorAll<HTMLElement>(".select"));

    const closeAllSelects = () => {
      selects.forEach((sel) => {
        sel.classList.remove("is-open");
        sel.querySelector(".select__icon")?.classList.remove("is-open");
        sel.querySelector(".select__dropdown")?.classList.remove("is-open");
      });
    };

    const reorderArticles = (sortMode: string) => {
      const wrap = document.getElementById("blog__articles-wrap");
      if (!wrap) return;
      const articles = Array.from(wrap.querySelectorAll<HTMLElement>(".article-wrap"));
      if (!articles.length) return;

      const sorted = [...articles].sort((a, b) => {
        const idA = Number(a.getAttribute("data-id") ?? 0);
        const idB = Number(b.getAttribute("data-id") ?? 0);
        if (sortMode === "oldest") return idA - idB;
        if (sortMode === "popular") return idB - idA;
        return idB - idA;
      });

      gsap.to(articles, {
        autoAlpha: 0,
        duration: 0.5,
        scale: 0.9,
        onComplete() {
          sorted.forEach((el) => wrap.appendChild(el));
          gsap.fromTo(
            sorted,
            { autoAlpha: 0, scale: 0.9 },
            { autoAlpha: 1, scale: 1, duration: 0.5 },
          );
        },
      });
    };

    selects.forEach((sel) => {
      const onSelectClick = (e: Event) => {
        e.stopPropagation();
        const willOpen = !sel.classList.contains("is-open");
        closeAllSelects();
        if (willOpen) {
          sel.classList.add("is-open");
          sel.querySelector(".select__icon")?.classList.add("is-open");
          sel.querySelector(".select__dropdown")?.classList.add("is-open");
        }
      };
      sel.addEventListener("click", onSelectClick);

      const optionCleanups: Array<() => void> = [];
      sel.querySelectorAll<HTMLElement>(".other-item").forEach((opt) => {
        const onOptClick = (e: Event) => {
          e.stopPropagation();
          const currentEl = sel.querySelector<HTMLElement>(".select__current p");
          const prevLabel = currentEl?.textContent?.trim() ?? "";
          const nextLabel = opt.textContent?.trim() ?? "";
          if (currentEl && nextLabel) {
            currentEl.textContent = nextLabel;
            if (prevLabel) opt.textContent = prevLabel;
            if (sel.closest(".filter__sort-wrap")) {
              reorderArticles(nextLabel.toLowerCase());
            }
          }
          closeAllSelects();
        };
        opt.addEventListener("click", onOptClick);
        optionCleanups.push(() => opt.removeEventListener("click", onOptClick));
      });

      selectCleanups.push(() => {
        sel.removeEventListener("click", onSelectClick);
        optionCleanups.forEach((fn) => fn());
      });
    });

    const onDocClick = () => closeAllSelects();
    document.addEventListener("click", onDocClick);

    return () => {
      unsubFirst();
      document.removeEventListener("click", onDocClick);
      selectCleanups.forEach((fn) => fn());
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  return null;
}
