# ProfitOS website

Marketing site redesign for [ProfitOS](https://profitos.si), the AI CRM for calling and WhatsApp sales teams (a product of TealOrca).

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | [Astro](https://astro.build) | Static HTML by default, so the marketing pages load fast and rank well. JavaScript ships only where a section needs it. |
| Motion | [GSAP](https://gsap.com) + ScrollTrigger | Scroll-driven storytelling: pinned scenes, scrubbed timelines, staggered reveals. Free for commercial use. |
| Scrolling | [Lenis](https://lenis.darkroom.engineering) | Smooth scrolling that stays in sync with ScrollTrigger. |
| Fonts | Outfit + Inter, self-hosted via Fontsource | No third-party font requests. |

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Layout

```
src/
  pages/index.astro            the homepage, section by section
  layouts/Base.astro           <head>, header, footer
  components/
    Header.astro  Footer.astro  LogoSprite.astro
    sections/                  Hero, Strip, Problem, Platform, Journey, Intelligence,
                               Receptionist, Industries, Compare, Proof, Pricing,
                               GettingStarted, FinalCta
  styles/global.css            brand tokens and all styles
  scripts/home.js              interactive parts (tabs, funnel, pricing finder)
  scripts/motion.js            Lenis + GSAP; add one story beat per section here
docs/
  research-board.html          competitors and inspiration
  prototype/                   the single-file prototype, plus the isometric hero variant
```

## Brand

Paper `#F3F1EC` · Card `#FBFAF7` · Ink `#141714` · Stone `#5F635D` · Forest `#0E382F` · Signal `#1F9074` (text uses `#167058` for contrast) · Lime `#A8E26A`.

Motion respects `prefers-reduced-motion`: `motion.js` does nothing when it is set.
