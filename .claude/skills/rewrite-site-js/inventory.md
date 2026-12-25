# The site's scripts

Everything https://dontboardme.com/ runs that is the site's own code (libraries such as GSAP,
jQuery or Lenis and analytics are left out: use their npm packages, and don't
rebuild tracking). The readable copies are in `.livery-build/handoff/original/`; none of
them runs in this project. Rebuild what each one does, in this order: scripts that
touch the page first, smallest first; code nothing on the page refers to last.

Classes and ids are read from each script's code and kept only when the page's
markup has them, so they are what the rebuilt version has to find. "Switches"
are state classes the script adds or removes (`is-open`, `active`…): the CSS
for those states is still in the project, so adding the same class gives the
same look.

Keep the **Status** column up to date as you work: `todo`, `rebuilt in <file>`,
`not needed (<why>)`, or `stuck (<what differs>)`.

| # | Script | From | Lines | Libraries | Draws with | Used in | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `_nuxt/CostWalking.b3a5743b.js` | a file of the site | 70 | - | - | - | rebuilt in `components/interactions/PageShellEffects.tsx` |
| 2 | `_nuxt/validateEmail.735a1562.js` | a file of the site | 129 | - | - | - | not needed (helper for unexported form pages) |
| 3 | `_nuxt/InstagramBlock.95499e99.js` | a file of the site | 184 | - | - | `BlogPostsSection.tsx`, `Section2.tsx` | rebuilt in `components/interactions/InstagramBlockInteraction.tsx` |
| 4 | `_nuxt/Footer.5339c41e.js` | a file of the site | 189 | - | - | `Footer.tsx`, `Footer.tsx`, `FooterTopPart.tsx` | rebuilt in `components/interactions/PageShellEffects.tsx` |
| 5 | `_nuxt/pricing.c186fe60.js` | a file of the site | 299 | jQuery | - | `DetailsSection.tsx`, `TheMoreYourSection.tsx`, `PriceItem.tsx` | rebuilt in `components/interactions/PricingInteraction.tsx` |
| 6 | `_nuxt/contacts.e675cdb6.js` | a file of the site | 402 | jQuery | - | - | not needed (page `/contacts` not exported) |
| 7 | `_nuxt/index.dc646724.js` | a file of the site | 478 | - | - | `BlogPostsSection.tsx` | rebuilt in `components/interactions/BlogInteraction.tsx` |
| 8 | `_nuxt/book-now.ff0d3f79.js` | a file of the site | 575 | - | - | - | not needed (page `/book-now` not exported) |
| 9 | `_nuxt/about-us.12d9ecf3.js` | a file of the site | 862 | ScrollTrigger, jQuery | - | - | not needed (page `/about-us` not exported) |
| 10 | `_nuxt/usePageMeta.69b583ad.js` | a file of the site | 949 | - | - | `GraphicIcon8.tsx`, `Header.tsx`, `HeaderMenuNav.tsx`, `HeaderMenuNavLink.tsx` +8 | rebuilt in `components/interactions/HeaderInteraction.tsx` |
| 11 | `_nuxt/index.d67f6018.js` | a file of the site | 1780 | ScrollTrigger, jQuery | - | `Active.tsx`, `HeaderMenuNav.tsx`, `BlogPostsSection.tsx`, `CircleActiveIcon.tsx` +8 | rebuilt in `HeroInteraction.tsx`, `OurServicesInteraction.tsx`, `HowItWorksInteraction.tsx`, `CarePetInteraction.tsx`, `BookConsultationInteraction.tsx`, `CostOfWalkingInteraction.tsx` |
| 12 | `_nuxt/lottie.5437493b.js` | a file of the site | 11775 | - | canvas 2D | - | rebuilt via npm `lottie-web` in `components/interactions/HeroInteraction.tsx` |
| 13 | `_nuxt/swiper-vue.b4b441a1.js` | a file of the site | 12020 | jQuery, Swiper | - | - | rebuilt via npm `swiper` in `HowItWorksInteraction.tsx`, `CarePetInteraction.tsx`, `InstagramBlockInteraction.tsx` |
| 14 | `_nuxt/entry.66570678.js` | a file of the site | 16956 | GSAP, ScrollTrigger, SplitText, jQuery | - | `page.tsx`, `page.tsx`, `page.tsx`, `Active.tsx` +8 | rebuilt via npm `gsap`/`lenis` in `lib/motion/*`, `PreloaderInteraction.tsx`, `PageShellEffects.tsx` |
| 15 | `inline/home/inline-1.js` | inline script 1 on the home page | 1 | - | - | - | not needed (Nuxt runtime config) |
| 16 | `inline/pricing/inline-1.js` | inline script 1 on the pricing page | 1 | - | - | - | not needed (Nuxt runtime config) |
| 17 | `inline/blog/inline-1.js` | inline script 1 on the blog page | 1 | - | - | - | not needed (Nuxt runtime config) |
| 18 | `_nuxt/formattingDateToUS.bf5b0196.js` | a file of the site | 2 | - | - | - | not needed (helper for unexported pages) |
| 19 | `_nuxt/useShowPageAnim.9d6b0af9.js` | a file of the site | 2 | - | - | - | rebuilt in `lib/motion/preloader-state.ts` |
| 20 | `_nuxt/CarePetRightBall.d1205ab0.js` | a file of the site | 18 | - | - | - | not needed (static SVG icon already in `components/`) |
| 21 | `_nuxt/ArrowDown.c3b995e1.js` | a file of the site | 42 | - | - | - | not needed (static SVG icon already in `components/`) |
| 22 | `_nuxt/privacy-policy.8775190a.js` | a file of the site | 83 | - | - | - | not needed (page `/privacy-policy` not exported) |
| 23 | `_nuxt/terms-of-use.03c9afab.js` | a file of the site | 83 | - | - | - | not needed (page `/terms-of-use` not exported) |
| 24 | `_nuxt/useShowPageAnimFirst.9f0c167c.js` | a file of the site | 109 | - | - | - | rebuilt in `lib/motion/text-reveal.ts` and `lib/motion/preloader-state.ts` |
| 25 | `_nuxt/_slug_.95e090dc.js` | a file of the site | 137 | jQuery | - | - | not needed (blog detail page not exported) |
| 26 | `_nuxt/faq.e316f525.js` | a file of the site | 173 | jQuery | - | - | not needed (page `/faq` not exported) |
| 27 | `_nuxt/services.d585fcf7.js` | a file of the site | 357 | - | - | - | not needed (page `/services` not exported) |

## 1. _nuxt/CostWalking.b3a5743b.js

- Code: `.livery-build/handoff/original/_nuxt/CostWalking.b3a5743b.js` (a file of the site, 70 lines)
- Classes it looks up: none
- Classes it switches: `is-hovered`
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 2. _nuxt/validateEmail.735a1562.js

- Code: `.livery-build/handoff/original/_nuxt/validateEmail.735a1562.js` (a file of the site, 129 lines)
- Classes it looks up: none
- Classes it switches: `has-value`
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 3. _nuxt/InstagramBlock.95499e99.js

- Code: `.livery-build/handoff/original/_nuxt/InstagramBlock.95499e99.js` (a file of the site, 184 lines)
- Classes it looks up: `dog-card`, `inst-block__text-left`, `inst-block__text-right`
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: `components/blog/sections/BlogPostsSection.tsx`, `components/home/sections/Section2.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 4. _nuxt/Footer.5339c41e.js

- Code: `.livery-build/handoff/original/_nuxt/Footer.5339c41e.js` (a file of the site, 189 lines)
- Classes it looks up: `footer__top-right_right`
- Classes it switches: `--left-footer-offset`
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: `components/blog/layout/Footer.tsx`, `components/home/layout/Footer.tsx`, `components/pricing/layout/FooterTopPart.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 5. _nuxt/pricing.c186fe60.js

- Code: `.livery-build/handoff/original/_nuxt/pricing.c186fe60.js` (a file of the site, 299 lines)
- Classes it looks up: `price-circle`, `pricing__title`, `pricing__description`, `pricing__sub-title`, `pricing__main-bg`, `price-item`
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: jQuery
- Elements in: `components/pricing/sections/DetailsSection.tsx`, `components/pricing/sections/TheMoreYourSection.tsx`, `components/pricing/ui/PriceItem.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 6. _nuxt/contacts.e675cdb6.js

- Code: `.livery-build/handoff/original/_nuxt/contacts.e675cdb6.js` (a file of the site, 402 lines)
- Classes it looks up: none
- Classes it switches: `disabled`
- Ids: none
- Events and timing: `mousemove`
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 7. _nuxt/index.dc646724.js

- Code: `.livery-build/handoff/original/_nuxt/index.dc646724.js` (a file of the site, 478 lines)
- Classes it looks up: `article-wrap`, `blog__title`, `blog__filter-wrap`, `show-tab-anim`
- Classes it switches: `is-open`
- Ids: `blog__articles-wrap`
- Events and timing: none
- Libraries: none
- Elements in: `components/blog/sections/BlogPostsSection.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 8. _nuxt/book-now.ff0d3f79.js

- Code: `.livery-build/handoff/original/_nuxt/book-now.ff0d3f79.js` (a file of the site, 575 lines)
- Classes it looks up: none
- Classes it switches: `is-open`, `disabled`
- Ids: none
- Events and timing: `keypress`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 9. _nuxt/about-us.12d9ecf3.js

- Code: `.livery-build/handoff/original/_nuxt/about-us.12d9ecf3.js` (a file of the site, 862 lines)
- Classes it looks up: none
- Classes it switches: `is-paused`, `--about-offset-ball`
- Ids: none
- Events and timing: `(timers)`
- Libraries: ScrollTrigger, jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 10. _nuxt/usePageMeta.69b583ad.js

- Code: `.livery-build/handoff/original/_nuxt/usePageMeta.69b583ad.js` (a file of the site, 949 lines)
- Classes it looks up: `burger-line__top`, `burger-line__bottom`, `header-menu__nav-link`, `header-menu__social-links`, `social-link`
- Classes it switches: `is-open`
- Ids: `header-hover__line`, `header-hover__btn`, `header`
- Events and timing: `scroll`, `(IntersectionObserver)`, `(timers)`
- Libraries: none
- Elements in: `components/blog/icons/GraphicIcon8.tsx`, `components/blog/layout/Header.tsx`, `components/blog/layout/HeaderMenuNav.tsx`, `components/blog/ui/HeaderMenuNavLink.tsx`, `components/home/icons/GraphicIcon5.tsx`, `components/home/layout/Header.tsx`, `components/home/layout/HeaderMenuNav.tsx`, `components/home/sections/Section.tsx`, `components/home/ui/HeaderMenuNavLink.tsx`, `components/icons/HeaderHoverLineIcon.tsx`, `components/layout/HeaderRightPart.tsx`, `components/pricing/icons/GraphicIcon5.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 11. _nuxt/index.d67f6018.js

- Code: `.livery-build/handoff/original/_nuxt/index.d67f6018.js` (a file of the site, 1780 lines)
- Classes it looks up: `our-services__decor-ball`, `our-services`, `our-services__title`, `how-works__how-works`, `toy-wrap`, `hidden_toy`, `third`, `first`, `second`, `services__slider-icons-wrap`, `toys-wrap`, `circle-label`, `wrap-process-card`, `plash-move-cards`, `how-works__title-mob`, `how-works__mob-desc`, `how-works__description`, `cursor-character`, `care-pet_content`, `care-pet_left-ball`, `care-pet_right-ball`, `care-pet_content-title`, `care-pet__description`, `care-pet__content-read`, `care-pet__semicircle`, `care-pet__book-consult`, `care-pet__book-arrow`, `decor__yellow-ball`, `book-consult__title`, `book-consult__description`, `cost-of-walking__title-part`, `cost-of-walking__card`, `cost-of-walking__cards-wrap`, `mobile-title`, `h2`, `mobile-title__letter`, `mobile__sub-title`, `main-page__title`, `bottom-title__letter`, `small_title`
- Classes it switches: `circle-active`, `slide-text__wrap-hidden`, `active`, `is-active`, `visible`, `hidden`, `is-open`, `anim-show`
- Ids: `cursor-mouse`, `white-dog__anim`
- Events and timing: `mousemove`
- Libraries: ScrollTrigger, jQuery
- Elements in: `components/blog/layout/Active.tsx`, `components/blog/layout/HeaderMenuNav.tsx`, `components/blog/sections/BlogPostsSection.tsx`, `components/home/icons/CircleActiveIcon.tsx`, `components/home/layout/Active.tsx`, `components/home/layout/HeaderMenuNav.tsx`, `components/home/sections/BookConsultationSection.tsx`, `components/home/sections/CarePetSection.tsx`, `components/home/sections/CostOfWalkingSection.tsx`, `components/home/sections/HowItWorksSection.tsx`, `components/home/sections/PageOurServicesSection.tsx`, `components/home/sections/Section.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 12. _nuxt/lottie.5437493b.js

- Code: `.livery-build/handoff/original/_nuxt/lottie.5437493b.js` (a file of the site, 11775 lines)
- Draws with: canvas 2D (see "3D and canvas" in SKILL.md)
- Classes it looks up: none
- Classes it switches: `visible`, `aria-hidden`, `hidden`
- Ids: none
- Events and timing: `load`, `error`, `destroy`, `_active`, `_idle`, `(animation frames)`, `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 13. _nuxt/swiper-vue.b4b441a1.js

- Code: `.livery-build/handoff/original/_nuxt/swiper-vue.b4b441a1.js` (a file of the site, 12020 lines)
- Classes it looks up: none
- Classes it switches: `swiper-pagination`, `swiper-scrollbar`, `swiper-button-next`, `swiper-button-prev`, `--`, `hidden`, `--swiper-centered-offset-before`, `--swiper-centered-offset-after`, `loading`, `current`, `swiper-slide-active`, `swiper-slide-visible`, `visible`
- Ids: none
- Events and timing: `transitionend`, `resize`, `orientationchange`, `touchstart`, `load`, `init`, `pointerenter`, `pointerleave`, `visibilitychange`, `_slideClass`, `(animation frames)`, `(timers)`
- Libraries: jQuery, Swiper
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 14. _nuxt/entry.66570678.js

- Code: `.livery-build/handoff/original/_nuxt/entry.66570678.js` (a file of the site, 16956 lines)
- Classes it looks up: `page`, `preloader__content-wrap`, `preloader__ball-wrap`, `preloader__title`, `preloader__description`, `preloader__title-mob`, `left-circle`, `right-circle`
- Classes it switches: `pin-spacer`, `pin-spacer-`, `lenis`, `lenis-smooth`, `lenis-scrolling`, `lenis-stopped`, `router-link-active`, `router-link-exact-active`, `aria-current`, `fixed`, `--`, `hidden`, `visible`, `--vh`, `--vw`, `loading`
- Ids: none
- Events and timing: `load`, `error`, `popstate`, `beforeunload`, `change`, `matchMediaInit`, `matchMediaRevert`, `matchMedia`, `refresh`, `(animation frames)`, `(timers)`
- Libraries: GSAP, ScrollTrigger, SplitText, jQuery
- Elements in: `app/(blog)/blog/page.tsx`, `app/(home)/page.tsx`, `app/(pricing)/pricing/page.tsx`, `components/blog/layout/Active.tsx`, `components/blog/layout/Footer.tsx`, `components/blog/layout/HeaderMenuNav.tsx`, `components/blog/sections/BlogPostsSection.tsx`, `components/home/layout/Footer.tsx`, `components/home/layout/Header.tsx`, `components/home/layout/HeaderMenu.tsx`, `components/home/sections/BookConsultationSection.tsx`, `components/home/sections/CostOfWalkingSection.tsx`
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 15. inline/home/inline-1.js

- Code: `.livery-build/handoff/original/inline/home/inline-1.js` (inline script 1 on the home page, 1 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 16. inline/pricing/inline-1.js

- Code: `.livery-build/handoff/original/inline/pricing/inline-1.js` (inline script 1 on the pricing page, 1 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 17. inline/blog/inline-1.js

- Code: `.livery-build/handoff/original/inline/blog/inline-1.js` (inline script 1 on the blog page, 1 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 18. _nuxt/formattingDateToUS.bf5b0196.js

- Code: `.livery-build/handoff/original/_nuxt/formattingDateToUS.bf5b0196.js` (a file of the site, 2 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 19. _nuxt/useShowPageAnim.9d6b0af9.js

- Code: `.livery-build/handoff/original/_nuxt/useShowPageAnim.9d6b0af9.js` (a file of the site, 2 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 20. _nuxt/CarePetRightBall.d1205ab0.js

- Code: `.livery-build/handoff/original/_nuxt/CarePetRightBall.d1205ab0.js` (a file of the site, 18 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 21. _nuxt/ArrowDown.c3b995e1.js

- Code: `.livery-build/handoff/original/_nuxt/ArrowDown.c3b995e1.js` (a file of the site, 42 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 22. _nuxt/privacy-policy.8775190a.js

- Code: `.livery-build/handoff/original/_nuxt/privacy-policy.8775190a.js` (a file of the site, 83 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 23. _nuxt/terms-of-use.03c9afab.js

- Code: `.livery-build/handoff/original/_nuxt/terms-of-use.03c9afab.js` (a file of the site, 83 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 24. _nuxt/useShowPageAnimFirst.9f0c167c.js

- Code: `.livery-build/handoff/original/_nuxt/useShowPageAnimFirst.9f0c167c.js` (a file of the site, 109 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: `(timers)`
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 25. _nuxt/_slug_.95e090dc.js

- Code: `.livery-build/handoff/original/_nuxt/_slug_.95e090dc.js` (a file of the site, 137 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 26. _nuxt/faq.e316f525.js

- Code: `.livery-build/handoff/original/_nuxt/faq.e316f525.js` (a file of the site, 173 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: jQuery
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes

## 27. _nuxt/services.d585fcf7.js

- Code: `.livery-build/handoff/original/_nuxt/services.d585fcf7.js` (a file of the site, 357 lines)
- Classes it looks up: none
- Classes it switches: none
- Ids: none
- Events and timing: none
- Libraries: none
- Elements in: nothing on the page (a helper, or code for other pages): check before rebuilding it
- Measured on the live site (`.livery-build/recordings/`): nothing on its classes
