"use client";

import { useEffect, useState } from "react";
import Swiper from "swiper";
import { withBasePath } from "@/lib/base-path";
import { gsap, ScrollTrigger, isDesktopViewport, type SplitText } from "@/lib/motion/gsap";
import { onPageAnim } from "@/lib/motion/preloader-state";
import { lockScroll } from "@/lib/motion/smooth-scroll";
import { splitLineReveal, fadeUpReveal, revertSplits } from "@/lib/motion/text-reveal";

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  publishedAt: string;
  message: string;
  image: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "JaneDoe",
    title:
      "I recently used the dog care service, and I couldn't be happier! The team took excellent care of my furry friend, providing regular updates and even sending adorable photos. Highly recommended!",
    publishedAt: "02 Nov, 2023",
    message:
      "What impressed me the most was their attention to detail. They not only followed my dog's feeding and walking schedule meticulously but also took note of his favorite toys and playtime preferences. It's these thoughtful touches that make them stand out, and I'm genuinely grateful for the personalized care they provided.",
    image: "/section2/medium-image-883ad1c84e.webp",
  },
  {
    id: 2,
    name: "HappyPF",
    title:
      "Our experience with this dog care service was fantastic. The caregivers were professional, attentive, and clearly love dogs. Our pup came back happy and healthy. A+ service!",
    publishedAt: "01 Dec, 2023",
    message:
      "Beyond the exceptional care, what I found particularly commendable was their commitment to cleanliness. Our dog returned not only content but also freshly groomed, a surprising and delightful bonus. It's evident that they go the extra mile to ensure every aspect of our pet's well-being is considered.",
    image: "/section2/medium-image-883ad1c84e.webp",
  },
  {
    id: 3,
    name: "Mike",
    title:
      "I'm so grateful for the peace of mind this service gave me. They not only fed and walked my dog but also gave him the love and attention he craves. Will definitely use them again.",
    publishedAt: "01 Dec, 2023",
    message:
      "One aspect that truly won me over was their communication style. I received daily updates, not just about my dog's activities but also about his mood and any noteworthy behaviors. It felt like I was kept in the loop in a way that went beyond mere logistics, reinforcing the trust I had in their care.",
    image: "/section2/medium-1547585-aa15f8ce2a.webp",
  },
  {
    id: 4,
    name: "Joe",
    title:
      "This service is a game-changer! The convenience of having someone reliable take care of my dog while I'm away is priceless. The team is trustworthy, and my dog adores them.",
    publishedAt: "01 Dec, 2023",
    message:
      "Adding to the convenience, what I appreciated was their adaptability. My dog has a specific diet, and they not only followed it diligently but were also accommodating when I provided some homemade treats for him. It's these small gestures that showcase their dedication to both the pet and the owner.",
    image: "/section2/medium-large-3e78beb56a.webp",
  },
  {
    id: 5,
    name: "Clara",
    title:
      "Used this dog care service for the first time and couldn't be more pleased. The communication was excellent, and I felt reassured that my dog was in good hands. Will be a repeat customer for sure.",
    publishedAt: "01 Dec, 2023",
    message:
      "Something that pleasantly surprised me was their commitment to environmental enrichment. They introduced new toys and games to keep my dog stimulated, and the positive impact on his mood was evident. It's clear they understand the importance of mental stimulation for a happy and healthy pet.",
    image: "/section2/section2-5.webp",
  },
  {
    id: 6,
    name: "Torry",
    title:
      "Five stars for this dog care service! They went above and beyond, organizing fun activities for my dog. It's evident they genuinely care about the well-being and happiness of the pets they look after.",
    publishedAt: "25 Dec, 2026",
    message:
      "Additionally, they provided a detailed activity log, outlining not just the standard care routine but also the specific adventures my dog embarked on during the day. It was like reading a personalized adventure diary for my furry friend, making their service truly unique.",
    image: "/section2/medium-1618027531-13-p-sobaka-i-chelovek-sobaki-kr.webp",
  },
  {
    id: 7,
    name: "Flo",
    title:
      "I travel frequently for work, and finding a reliable dog care service has been a game-changer. The team here is consistent, responsible, and treats my dog like their own. Thank you!",
    publishedAt: "25 Dec, 2026",
    message:
      "Thank you! What stood out to me was their proactive approach to health care. They noticed a minor cut on my dog during one visit and promptly informed me, even offering to apply a pet-safe ointment. It's this level of vigilance that truly sets them apart.",
    image: "/section2/medium-16fefe55f03c9bffd7bd870be9402df0c76aad3d-74.webp",
  },
  {
    id: 8,
    name: "Tom",
    title:
      "My dog can be a bit anxious, but the caregivers at this service were patient and understanding. They took the time to build trust, and now my dog eagerly looks forward to their visits. Great job!",
    publishedAt: "01 Dec, 2023",
    message:
      "Furthermore, their dedication to safety was evident. They conducted a thorough pet-proofing of my home and suggested minor adjustments to ensure my dog's environment was hazard-free. It's this attention to detail that gives me confidence in their commitment to my pet's well-being.",
    image: "/section2/medium-089df56000232e2b8f0133d4adcd7674-a86e4d535b.webp",
  },
  {
    id: 9,
    name: "Sofi",
    title:
      "We used this service for our energetic, adventure-loving dog, and he had the time of his life! The team took him on exciting outings, and he came back tired but happy. Highly recommend for active dogs!",
    publishedAt: "01 Dec, 2023",
    message:
      "Additionally, their commitment to documenting the adventures with photos and videos was a pleasant surprise. It allowed me to share in my dog's joy even when I couldn't be there, creating a wonderful connection between their service and our family.",
    image: "/section2/medium-sobaka-pes-divchina-freepik-com-1200x675-ac.webp",
  },
  {
    id: 10,
    name: "Nik",
    title:
      "The dog care service exceeded my expectations. From the initial meet-and-greet to the daily updates, the professionalism and care shown were remarkable. It's evident that they love what they do. Truly grateful for their services!",
    publishedAt: "01 Dec, 2023",
    message:
      "Truly grateful for their services! One thing that sets them apart is their commitment to continuous improvement. They sought feedback after each service and genuinely listened to my suggestions, showing a dedication to evolving and providing the best possible care. It's this proactive approach that ensures they remain my top choice for dog care.",
    image: "/section2/medium-dog-3344414-1920-1200x675-2dccbb4050.webp",
  },
];

const LETTER_OFFSETS = [0, 10, 20, 30, 45, 60, 70, 80, 93, 104];
const CURSOR_MARGIN = 20;
const QUOTE_WORD_LIMIT = 18;

/**
 * Rebuilds TheCare / Testimonials section and ModalTestimonial from index.d67f6018.js.
 */
export default function CarePetInteraction() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeId, setActiveId] = useState(1);

  const activeTestimonial = TESTIMONIALS.find((t) => t.id === activeId) ?? TESTIMONIALS[0];
  const activeIndex = TESTIMONIALS.findIndex((t) => t.id === activeId) + 1;

  useEffect(() => {
    const splits: SplitText[] = [];
    let swiper: Swiper | null = null;
    let isSliding = false;
    let currentId = 1;

    const quoteEl = document.querySelector<HTMLElement>(".care-pet__content-read");
    const readWrap = document.querySelector<HTMLElement>(".care-pet__content-read-wrap");
    const prevBtn = document.querySelector<HTMLButtonElement>(".testimonial__btn-prev");
    const nextBtn = document.querySelector<HTMLButtonElement>(".testimonial__btn-next");
    const cursorEl = document.getElementById("cursor-mouse");
    const cursorChars = cursorEl ? Array.from(cursorEl.querySelectorAll<HTMLElement>(".cursor-character")) : [];

    const updateActiveTestimonial = (nextId: number) => {
      currentId = nextId;
      setActiveId(nextId);
      const item = TESTIMONIALS.find((t) => t.id === nextId) ?? TESTIMONIALS[0];
      if (quoteEl) {
        quoteEl.textContent = `${item.title.split(" ").slice(0, QUOTE_WORD_LIMIT).join(" ")}...`;
      }
      document.querySelectorAll<HTMLElement>(".testimonial-slide").forEach((slide) => {
        const numText = slide.querySelector(".testimonial-slide__num")?.textContent?.trim();
        const point = slide.querySelector(".testimonial-slide__point");
        point?.classList.toggle("active", Number(numText) === nextId);
      });
    };

    const stepTestimonial = (dir: "next" | "prev") => {
      if (isSliding) return;
      if (dir === "next") {
        swiper?.slideNext();
        const idx = TESTIMONIALS.findIndex((t) => t.id === currentId);
        const next = TESTIMONIALS[idx + 1] ?? TESTIMONIALS[0];
        updateActiveTestimonial(next.id);
      } else {
        swiper?.slidePrev();
        const idx = TESTIMONIALS.findIndex((t) => t.id === currentId);
        const prev = TESTIMONIALS[idx - 1] ?? TESTIMONIALS[TESTIMONIALS.length - 1];
        updateActiveTestimonial(prev.id);
      }
    };

    const swiperEl = document.querySelector<HTMLElement>(".care-pet__testimonials-slider .swiper");
    if (swiperEl) {
      swiper = new Swiper(swiperEl, {
        slidesPerView: "auto",
        speed: 500,
        centeredSlides: true,
        loop: true,
        on: {
          slideChangeTransitionStart() {
            isSliding = true;
          },
          slideChangeTransitionEnd() {
            isSliding = false;
          },
        },
      });
    }

    const slideClickHandlers: Array<{ el: HTMLElement; fn: (e: Event) => void }> = [];
    document.querySelectorAll<HTMLElement>(".testimonial-slide").forEach((slide) => {
      const fn = (e: Event) => {
        e.stopPropagation();
        const numText = slide.querySelector(".testimonial-slide__num")?.textContent?.trim();
        const id = Number(numText);
        if (id >= 1 && id <= TESTIMONIALS.length) {
          updateActiveTestimonial(id);
        }
      };
      slide.addEventListener("click", fn);
      slideClickHandlers.push({ el: slide, fn });
    });

    const onPrev = () => stepTestimonial("prev");
    const onNext = () => stepTestimonial("next");
    const onOpenModal = (e: Event) => {
      e.stopPropagation();
      setModalOpen(true);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!cursorChars.length) return;
      const x = e.pageX;
      const y = e.pageY - window.scrollY;
      const tl = gsap.timeline();
      cursorChars.forEach((char, idx) => {
        tl.to(
          char,
          {
            duration: 1.2,
            delay: 0.04,
            top: y,
            left: x + (LETTER_OFFSETS[idx] ?? idx * 10) + CURSOR_MARGIN,
            ease: "power4.out",
            overwrite: "auto",
          },
          "<",
        );
      });
    };

    const onReadEnter = () => {
      if (!isDesktopViewport()) return;
      cursorChars.forEach((char) => {
        gsap.fromTo(char, { opacity: 0 }, { opacity: 1, duration: 1, overwrite: "auto" });
      });
    };
    const onReadLeave = () => {
      if (!isDesktopViewport()) return;
      cursorChars.forEach((char) => {
        gsap.fromTo(char, { opacity: 1 }, { opacity: 0, duration: 1, overwrite: "auto" });
      });
    };

    prevBtn?.addEventListener("click", onPrev);
    nextBtn?.addEventListener("click", onNext);
    quoteEl?.addEventListener("click", onOpenModal);
    readWrap?.addEventListener("mouseenter", onReadEnter);
    readWrap?.addEventListener("mouseleave", onReadLeave);

    const ctx = gsap.context(() => {});

    const unsubAnim = onPageAnim(() => {
      ctx.add(() => {
        splitLineReveal(".care-pet_content-title", {}, false, splits);
        fadeUpReveal(".care-pet__description");
        fadeUpReveal(".care-pet__content-read");

        gsap.from(".care-pet__semicircle", {
          scrollTrigger: {
            trigger: ".care-pet__semicircle",
            start: "bottom 95%",
            end: "bottom center",
            scrub: true,
          },
          opacity: 0,
          bottom: 260,
        });

        gsap.from(".care-pet__book-consult", {
          scrollTrigger: {
            trigger: ".care-pet__book-consult",
            start: "top 95%",
          },
          opacity: 0,
          bottom: 200,
        });

        gsap.from(".care-pet__book-arrow", {
          scrollTrigger: {
            trigger: ".care-pet__semicircle",
            start: "top 10%",
            end: "bottom top",
            scrub: true,
          },
          bottom: "8.5rem",
        });

        const ballsTl = gsap.timeline({
          defaults: {
            scrollTrigger: {
              scrub: true,
              trigger: ".care-pet_content",
              start: "top bottom",
              end: "center center",
            },
          },
        });
        ballsTl.to(".care-pet_left-ball", { yPercent: 50 });
        ballsTl.to(".care-pet_right-ball", { yPercent: -50 });

        if (isDesktopViewport()) {
          ScrollTrigger.create({
            trigger: ".care-pet_content",
            start: "top top",
            end: "bottom top",
            onEnter: () => window.addEventListener("mousemove", onMouseMove),
            onLeave: () => window.removeEventListener("mousemove", onMouseMove),
            onEnterBack: () => window.addEventListener("mousemove", onMouseMove),
            onLeaveBack: () => window.removeEventListener("mousemove", onMouseMove),
          });
        }
      });
    });

    return () => {
      unsubAnim();
      swiper?.destroy(true, true);
      window.removeEventListener("mousemove", onMouseMove);
      prevBtn?.removeEventListener("click", onPrev);
      nextBtn?.removeEventListener("click", onNext);
      quoteEl?.removeEventListener("click", onOpenModal);
      readWrap?.removeEventListener("mouseenter", onReadEnter);
      readWrap?.removeEventListener("mouseleave", onReadLeave);
      slideClickHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn));
      revertSplits(splits);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    lockScroll(true);
    const modal = document.querySelector<HTMLElement>(".modal");
    const overlay = document.querySelector<HTMLElement>(".overlay-modal.testimonial-modal");
    if (modal) {
      gsap.to(modal, {
        visibility: "visible",
        duration: 1,
        transform: "translateY(0%)",
        ease: "my-ease",
        onStart() {
          if (overlay) {
            gsap.to(overlay, { opacity: 0.6, ease: "my-ease", delay: 0.7 });
          }
        },
      });
    }
  }, [modalOpen]);

  const closeModal = () => {
    const modal = document.querySelector<HTMLElement>(".modal");
    const overlay = document.querySelector<HTMLElement>(".overlay-modal.testimonial-modal");
    lockScroll(false);
    if (!modal) {
      setModalOpen(false);
      return;
    }
    gsap.to(modal, {
      duration: 1,
      transform: "translateY(100%)",
      ease: "my-ease",
      onStart() {
        if (overlay) {
          gsap.to(overlay, { opacity: 0, ease: "my-ease", duration: 0.25 });
        }
      },
      onComplete() {
        gsap.set(modal, { visibility: "hidden" });
        setModalOpen(false);
      },
    });
  };

  if (!modalOpen) return null;

  return (
    <div className="modal" data-v-f028880d="">
      <div className="overlay-modal testimonial-modal" onClick={closeModal} data-v-f028880d="" />
      <div className="modal__header-mob" data-v-f028880d="">
        <div data-v-f028880d="">
          <span className="h9" data-v-f028880d="">
            {activeTestimonial.name}
          </span>
        </div>
        <button className="p2-medium" onClick={closeModal} data-v-f028880d="">
          close
        </button>
      </div>
      <header className="modal__header" data-v-f028880d="">
        <p className="p2-medium" data-v-f028880d="">
          {activeTestimonial.name}
        </p>
        <button className="modal__btn-close" onClick={closeModal} aria-label="Close modal" data-v-f028880d="">
          <svg width="43" height="14" viewBox="0 0 43 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="6" width="43" height="2" className="close-rect-modal1" fill="white" />
            <rect x="0" y="6" width="43" height="2" className="close-rect-modal2" fill="white" />
          </svg>
        </button>
        <p className="p2-medium" data-v-f028880d="">
          {`${String(activeIndex).padStart(2, "0")}-${String(TESTIMONIALS.length).padStart(2, "0")}`}
        </p>
      </header>
      <main className="modal__main" data-lenis-prevent="" data-v-f028880d="">
        <div className="modal__main-left" data-v-f028880d="">
          <img
            className="inner-img"
            src={withBasePath(activeTestimonial.image)}
            alt="user review image"
            data-v-f028880d=""
          />
        </div>
        <div className="modal__main-right" data-v-f028880d="">
          <div data-v-f028880d="">
            <p className="p2-medium" data-v-f028880d="">
              {activeTestimonial.publishedAt}
            </p>
            <p className="testimonial__title h9" data-v-f028880d="">
              {activeTestimonial.title}
            </p>
          </div>
          <div className="testimonial__description-wrap" data-v-f028880d="">
            <p className="p1-medium" data-v-f028880d="">
              {activeTestimonial.message}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
