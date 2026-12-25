# How dontboardme.com is built

A short tour of https://dontboardme.com/, a site made with Nuxt and Vue, as this folder has it: how the layout is put together, the type and colour, what moves and what makes it move. Every link opens the file it's about, so you can read along. It follows the home page (`/`); the folder has 3 pages.

## At a glance

- **Made with** Nuxt and Vue, with jQuery, ScrollTrigger, GSAP, SplitText and Swiper in its scripts.
- **4 sections**, top to bottom, each a component in [`components/`](<components/>).
- **The layout changes at** 1023px, 1024px, 1025px and 1920px.
- **Set in** Bayon and Neue Montreal (2 font files in [`public/`](<public/>)).
- **27 scripts of its own** drive what moves; [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>) lists them.
- **It loads 131 files** (18.8 MB).

## The page, top to bottom

The page file is [`app/(home)/page.tsx`](<app/(home)/page.tsx>). It renders these sections in order:

1. **MainContentSection** ([`components/home/sections/MainContentSection.tsx`](<components/home/sections/MainContentSection.tsx>)).
2. **PreloaderSvgIcon** ([`components/icons/PreloaderSvgIcon.tsx`](<components/icons/PreloaderSvgIcon.tsx>)).
3. **GraphicIcon** ([`components/icons/GraphicIcon.tsx`](<components/icons/GraphicIcon.tsx>)).
4. **HomeMotion** ([`components/home/HomeMotion.tsx`](<components/home/HomeMotion.tsx>)).

## The layout

The page is laid out mostly with flexbox: 83 flex containers and 3 grids. Content sits in a column up to 1024px wide.

The grids it uses most:

- `grid-template-columns: repeat(4, 1fr)`
- `grid-template-columns: repeat(3, 1fr)`

It changes shape at 1023px, 1024px, 1025px and 1920px: in the components these are the `min-[…]:` and `max-[…]:` prefixes (or `sm:`, `md:`, `lg:`), in the CSS the `@media` rules. Resize the browser across them to watch it happen.

## Type and colour

The type is **Bayon** and **Neue Montreal**, declared in [`app/(home)/globals.css`](<app/(home)/globals.css>), with the font files themselves in [`public/`](<public/>).

The colours used most, in order: `#e33529`, `#a7a238`, `#fff500`, `#f3f3e9`, `#2b6786`, `#fcfcf7`.

## What moves, and what moves it

In CSS alone: 116 transitions (hover states, fades, the small things).

The rest is JavaScript. This folder has the markup and styles but not this code yet: the readable copies are reference, for rebuilding it.

- [`ArrowDown.c3b995e1.js`](<.livery-build/handoff/original/_nuxt/ArrowDown.c3b995e1.js>) (42 lines, from a file of the site).
- [`CarePetRightBall.d1205ab0.js`](<.livery-build/handoff/original/_nuxt/CarePetRightBall.d1205ab0.js>) (18 lines, from a file of the site).
- [`CostWalking.b3a5743b.js`](<.livery-build/handoff/original/_nuxt/CostWalking.b3a5743b.js>) (70 lines, from a file of the site): switches `.is-hovered`.
- [`Footer.5339c41e.js`](<.livery-build/handoff/original/_nuxt/Footer.5339c41e.js>) (189 lines, from a file of the site): switches `.--left-footer-offset`; touches [`Footer.tsx`](<components/blog/layout/Footer.tsx>), [`Footer.tsx`](<components/home/layout/Footer.tsx>) and [`FooterTopPart.tsx`](<components/pricing/layout/FooterTopPart.tsx>).
- [`InstagramBlock.95499e99.js`](<.livery-build/handoff/original/_nuxt/InstagramBlock.95499e99.js>) (184 lines, from a file of the site): touches [`BlogPostsSection.tsx`](<components/blog/sections/BlogPostsSection.tsx>) and [`Section2.tsx`](<components/home/sections/Section2.tsx>).
- [`_slug_.95e090dc.js`](<.livery-build/handoff/original/_nuxt/_slug_.95e090dc.js>) (137 lines, from a file of the site): uses jQuery.
- [`about-us.12d9ecf3.js`](<.livery-build/handoff/original/_nuxt/about-us.12d9ecf3.js>) (862 lines, from a file of the site): uses ScrollTrigger and jQuery; uses timers; switches `.is-paused` and `.--about-offset-ball`.
- [`book-now.ff0d3f79.js`](<.livery-build/handoff/original/_nuxt/book-now.ff0d3f79.js>) (575 lines, from a file of the site): listens for `keypress`; switches `.is-open` and `.disabled`.
- …and 19 more in [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>).

What those scripts actually do on the live page (durations, easings, start and end values) was measured in Chrome: [`.livery-build/recordings/`](<.livery-build/recordings/>).

## How the menu opens

[`entry.66570678.js`](<.livery-build/handoff/original/_nuxt/entry.66570678.js>) opens it on `load`, `error` and `popstate`: it adds or removes `.pin-spacer`, `.pin-spacer-` and `.lenis` on the elements in [`app/(blog)/blog/page.tsx`](<app/(blog)/blog/page.tsx>) and [`app/(home)/page.tsx`](<app/(home)/page.tsx>), and the CSS does the rest.

## Read next

- [`.livery-build/handoff/`](<.livery-build/handoff/>): the site's own scripts made readable, and its HTML as the server sends it.
- [`.livery-build/site/assets.json`](<.livery-build/site/assets.json>): every file the page loads, with its size.
- [`AGENTS.md`](<AGENTS.md>): how to finish the project with Claude Code (or any coding agent).
