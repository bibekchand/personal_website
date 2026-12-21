# Between Worlds — Bibek Chand

Editorial personal website for Bibek Chand, built as a set of full-page, scroll-stacked scenes with a Thangka-inspired visual language.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** with design tokens in `src/styles/index.css`
- **React Router v8**
- **GSAP** (ScrollTrigger, SplitText) for reveals and the musical hero headline
- **Lenis** for smooth scrolling with idle section settling
- **Howler** / Web Audio for the hero letter-audio engine
- **Motion for React (`framer-motion`)** for the custom cursor and click tidbits

## Getting started

```bash
bun install
bun run dev      # start the dev server
bun run build    # type-check and build for production
bun run lint     # run ESLint
bun run preview  # preview the production build
```

## Deploying

The site is published to the `gh-pages` branch and served at `https://chandbibek.com.np`.

```bash
bun run deploy   # builds and publishes dist/ to gh-pages
```

## Main page

Sections are implemented as sticky `ScenePanel` pages that stack and slide over one another:

1. Header
2. Hero — musical typography with per-letter sound fragments
3. About — contemporary Paubha visual plate
4. Explorations — selected projects, case-study modal, and tabbed laboratory
5. Gallery — five-frame photo mosaic
6. Marginalia — notes and field observations
7. Contact
8. Footer / Colophon

Shared scene, parallax, reveal, and smooth-scroll conventions are documented in `AGENT.md`.

## Custom Thangka cursor

The custom cursor lives in `src/components/CustomCursor.tsx`, with artwork in `src/components/ThangkaCursorArt.tsx` and variants in `src/constants/thangkaCursor.ts`.

- **States:** a small solid sindoor arrowhead pointer with no tail (default / project areas), a small deep-indigo spark (buttons, links, clickable controls), and a slim indigo I-beam (paragraphs, inputs, and text selection).
- **Motion:** follows the Chronelab cursor motion model — critically damped spring follow (`stiffness: 220`, `damping: 26`, `mass: 0.35`), velocity-based tilt (`±10°`), mode scaling, and a `0.82×` pressed scale.
- **Minimal trail:** no trail layer; the cursor moves on its own to keep the page clean.
- **Click burst:** `src/components/ClickTidbits.tsx` scatters eight tiny gold sparks and sindoor dots radially on left-click over `440ms` with `cubic-bezier(0.2, 0, 0, 1)`.
- **Guards:** enabled only for `(hover: hover) and (pointer: fine)` devices; hides the native cursor through the `custom-cursor-active` class; respects `prefers-reduced-motion`.
- **Pointer events:** cursor and click listeners are passive, so they do not interfere with Lenis scrolling, the hero audio toggle, or other interactions.

## Assets

Static assets live in `public/images`, `public/audio`, and `public/fonts`.

Current placeholders awaiting final artwork:

- `/images/bibek_chand_signature.jpg` → `placeholder_bibek_chand_signature.svg`
- `/images/explorations_lora_pcb.jpg` → `placeholder_explorations_lora_pcb.svg`
- `/images/explorations_devanagari_glyphs.jpg` → `placeholder_explorations_devanagari_glyphs.svg`
- `/images/explorations_dhaka_polyrhythm.jpg` → `placeholder_explorations_dhaka_polyrhythm.svg`

## Project structure

```text
src/
  components/   shared UI, cursor, scenes, sections, modal
  constants/    navigation, cursor variants, letter music
  hooks/        smooth scroll, letter music engine
  pages/        HomePage
  router/       routes
  styles/       Tailwind entry, tokens, fonts, utilities
public/
  images/       artwork and placeholders
  audio/        hero sprite audio
  fonts/        display, body, label, and Devanagari fonts
```
