"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/motion/gsap";
import { lockScroll } from "@/lib/motion/smooth-scroll";
import { onHeaderReady } from "@/lib/motion/preloader-state";

/**
 * Rebuilds CommonHeader from usePageMeta.69b583ad.js.
 * - Scroll direction hides/shows #header and swaps nav <-> burger button after scrollY > 5
 * - Burger / mob menu button toggles .is-open on .header__menu & .header__menu-overlay and .open on .header__burger-btn
 * - Hovering #header-hover__btn animates #header-hover__line & #header-hover__btn
 */
export default function HeaderInteraction() {
  useEffect(() => {
    const header = document.getElementById("header");
    if (!header) return;

    let isOpen = false;
    let isHidden = false;
    let isScrolled = false;
    let lastScrollY = 0;
    let headerTween: gsap.core.Timeline | null = null;

    const menu = header.querySelector<HTMLElement>(".header__menu");
    const overlay = header.querySelector<HTMLElement>(".header__menu-overlay");
    const nav = header.querySelector<HTMLElement>(".header__menu-nav");
    const burgerBtn = header.querySelector<HTMLButtonElement>(".header__burger-btn");
    const mobButtons = Array.from(header.querySelectorAll<HTMLElement>(".header__left-mob-btn"));
    const mobMenuBtn = mobButtons.find((el) => el.tagName === "BUTTON");
    const closeBtn = header.querySelector<HTMLButtonElement>(".header-menu__mob-header button");
    const hoverBtn = header.querySelector<HTMLElement>("#header-hover__btn");
    const hoverLine = header.querySelector<SVGElement>("#header-hover__line");
    const burgerTop = header.querySelector<SVGRectElement>(".burger-line__top");
    const burgerBottom = header.querySelector<SVGRectElement>(".burger-line__bottom");

    // Initialize nav active state on load (matching original !C)
    nav?.classList.add("active");

    const hoverTl = gsap.timeline({ defaults: { duration: 0.27 }, paused: true });
    if (hoverLine) hoverTl.to(hoverLine, { y: 0 });
    if (hoverBtn) hoverTl.to(hoverBtn, { y: 12 }, "<");

    const burgerTl = gsap.timeline({ defaults: { duration: 0.3 }, paused: true });
    if (burgerTop && burgerBottom) {
      burgerTl.to(burgerTop, { attr: { y: 7 }, duration: 0.3, ease: "power2.in" });
      burgerTl.to(burgerBottom, { attr: { y: 7 }, duration: 0.3, ease: "power2.in" }, "<");
      burgerTl.to(burgerTop, { duration: 0.3, rotate: -17, transformOrigin: "center" });
      burgerTl.to(burgerBottom, { duration: 0.3, rotate: 17, transformOrigin: "center" }, "<");
    }

    const animateHeaderVisibility = (hide: boolean) => {
      headerTween?.kill();
      headerTween = gsap.timeline({ paused: true }).to(header, {
        duration: 0.35,
        yPercent: hide ? -100 : 0,
      });
      headerTween.play();
    };

    const updateNavClasses = () => {
      nav?.classList.toggle("active", !isScrolled);
      burgerBtn?.classList.toggle("active", isScrolled);
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 5) {
        if (isHidden) {
          isHidden = false;
          animateHeaderVisibility(false);
        }
        isScrolled = false;
        updateNavClasses();
        return;
      }

      const scrollingDown = lastScrollY < y;
      lastScrollY = y;

      if (scrollingDown && !isHidden) {
        isHidden = true;
        animateHeaderVisibility(true);
      } else if (!scrollingDown && isHidden) {
        isHidden = false;
        animateHeaderVisibility(false);
      }

      isScrolled = true;
      updateNavClasses();
    };

    const setMenuOpen = (open: boolean) => {
      isOpen = open;
      menu?.classList.toggle("is-open", isOpen);
      overlay?.classList.toggle("is-open", isOpen);
      burgerBtn?.classList.toggle("open", isOpen);
      lockScroll(isOpen);

      if (isOpen) {
        burgerTl.play();
        const tl = gsap.timeline({ defaults: { ease: "my-ease" } });
        tl.fromTo(
          ".header-menu__nav-link",
          { opacity: 0, y: 60 },
          { duration: 0.6, stagger: 0.1, opacity: 1, y: 0, delay: 0.4 },
        );
        tl.fromTo(
          ".header-menu__social-links > .social-link",
          { opacity: 0, yPercent: 50 },
          { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.1 },
          "<+=80%",
        );
      } else {
        burgerTl.reverse();
      }
    };

    const onToggleClick = (e: Event) => {
      e.stopPropagation();
      setMenuOpen(!isOpen);
    };

    const onBurgerHover = (entering: boolean) => {
      if (!isOpen || !burgerTop || !burgerBottom) return;
      const tl = gsap.timeline();
      tl.to(burgerTop, { duration: 0.3, rotate: entering ? -12 : -17, transformOrigin: "center" });
      tl.to(burgerBottom, { duration: 0.3, rotate: entering ? 12 : 17, transformOrigin: "center" }, "<");
    };

    const onBurgerEnter = () => onBurgerHover(true);
    const onBurgerLeave = () => onBurgerHover(false);

    const onHoverBtnEnter = () => hoverTl.restart();
    const onHoverBtnLeave = () => hoverTl.reverse();

    const onDocumentClick = (e: MouseEvent) => {
      if (!isOpen) return;
      const target = e.target as Node | null;
      if (target && menu?.contains(target)) return;
      setMenuOpen(false);
    };

    const onOverlayClick = () => {
      if (isOpen) setMenuOpen(false);
    };

    const unsubReady = onHeaderReady(() => {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    });

    burgerBtn?.addEventListener("click", onToggleClick);
    burgerBtn?.addEventListener("mouseenter", onBurgerEnter);
    burgerBtn?.addEventListener("mouseleave", onBurgerLeave);
    mobMenuBtn?.addEventListener("click", onToggleClick);
    closeBtn?.addEventListener("click", onToggleClick);
    overlay?.addEventListener("click", onOverlayClick);
    hoverBtn?.addEventListener("mouseenter", onHoverBtnEnter);
    hoverBtn?.addEventListener("mouseleave", onHoverBtnLeave);
    document.addEventListener("click", onDocumentClick);

    return () => {
      unsubReady();
      window.removeEventListener("scroll", onScroll);
      burgerBtn?.removeEventListener("click", onToggleClick);
      burgerBtn?.removeEventListener("mouseenter", onBurgerEnter);
      burgerBtn?.removeEventListener("mouseleave", onBurgerLeave);
      mobMenuBtn?.removeEventListener("click", onToggleClick);
      closeBtn?.removeEventListener("click", onToggleClick);
      overlay?.removeEventListener("click", onOverlayClick);
      hoverBtn?.removeEventListener("mouseenter", onHoverBtnEnter);
      hoverBtn?.removeEventListener("mouseleave", onHoverBtnLeave);
      document.removeEventListener("click", onDocumentClick);
      headerTween?.kill();
      hoverTl.kill();
      burgerTl.kill();
    };
  }, []);

  return null;
}
