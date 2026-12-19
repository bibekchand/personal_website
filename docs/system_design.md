---
name: "Between Worlds"
description: "Editorial, cultural-contemporary design system for Bibek Chand's personal portfolio and digital journal, blending Nepali mineral pigments and Lokta paper with Swiss typography and architectural framing."
---

## Overview

**Between Worlds** is an editorial and experimental personal archive for Bibek Chand—an electronics and communication engineering graduate, software developer, and creative technologist from Nepal. The aesthetic bridges traditional Nepali material culture (Paubha mineral pigments, handmade Lokta paper, Newari carved geometry, Dhaka textile rhythms) with Swiss editorial grid discipline and neo-brutalist graphic clarity.

The interface feels like an art publication and personal digital journal rather than a conventional developer portfolio or SaaS product. It prioritizes expressive typography, asymmetrical editorial compositions, generous breathing room, and tactile color blocking.

**Do's and Don'ts:**
- **Do** use Lokta Cream as the primary canvas, punctuated by deliberate, high-contrast Sindoor Red and Deep Indigo editorial sections.
- **Do** use Antique Gold, Terracotta, and Botanical Green as supporting accents for marginalia, metadata, and geometric linework.
- **Do** use crisp `1px` architectural borders, repeating Thangka/Paubha ornamental linework watermarks, and tonal surface shifts instead of drop shadows.
- **Do** reserve Sindoor Red (`primary`) for large display text, solid CTA fills, editorial bands, and borders—use Deep Indigo (`secondary`) or Botanical Green (`tertiary`) for small colored text on Lokta Cream (`surface`), and Lokta Cream (`lokta-cream`) or white (`on-secondary`) on Deep Indigo bands.
- **Don't** use purple-blue gradients, neon colors, glowing buttons, or glassmorphism (`backdrop-blur`).
- **Don't** use repetitive bento grids, walls of technology badges, terminal UIs, or cliché Nepali imagery (prayer flags, generic Everest backdrops).

## Colors

The palette draws from the vibrant mineral and festival pigments of *Echoes in the Valley* and Nepali Paubha art. **Sindoor Crimson** (`#D92B4B`) leads with high-energy editorial presence, **Cobalt Indigo** (`#1D3E8A`) anchors deep reflective bands, and **Warm Lokta Paper** (`#FAF3E3`) provides a crisp, luminous canvas.

- **Primary (Sindoor Crimson):** Vibrant festival red-crimson for bold editorial bands, active states, and graphic accents.
- **Secondary (Cobalt Indigo):** Rich, saturated cobalt-indigo for high-contrast intellectual and engineering sections.
- **Tertiary (Botanical Emerald):** Vivid mineral green for research indicators and geometric accents.
- **Supporting Pigments:** **Marigold Gold** (`#EBB83D`), **Vivid Terracotta** (`#D96236`), and **Cerulean Sky** (`#7CC9E8`) for poster-grade color blocking and ornamental linework.

```yaml
colors:
  sindoor-red: "#D92B4B"
  deep-indigo: "#1D3E8A"
  antique-gold: "#EBB83D"
  on-antique-gold: "#1C160C"
  terracotta: "#D96236"
  on-terracotta: "#1C160C"
  sky-cerulean: "#7CC9E8"
  on-sky-cerulean: "#102536"
  botanical-green: "#2A6B47"
  lokta-cream: "#FAF3E3"
  primary: "#D92B4B"
  on-primary: "#FFFFFF"
  secondary: "#1D3E8A"
  on-secondary: "#FFFFFF"
  tertiary: "#2A6B47"
  on-tertiary: "#FFFFFF"
  surface: "#FAF3E3"
  surface-container-low: "#FFFBF2"
  surface-container: "#F2E8D2"
  surface-container-high: "#E6DAC0"
  on-surface: "#1C160C"
  on-surface-variant: "#4A4132"
  outline: "#7A6F5D"
  outline-variant: "#D4C8B0"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A three-voice core typographic system balances literary warmth with engineering precision. **Baskervville** carries oversized display statements and philosophical headlines with sculpted transitional serif proportions; **Recursive** provides warm, engineered clarity for UI titles and long-form reading; **Spline Sans Mono** grounds technical coordinates, dates, archival indices, and marginalia labels.

For cultural and navigational accents, primary navbar links render in **Samarkan Normal** (`fonts/SamarkanNormal.ttf`, lowercase at `headline-sm` / `22px`) paired with Devanagari section numerals (`०२.`–`०५.`) in **Laila** / **Noto Sans Devanagari**, while occasional Nepali Devanagari phrases render in **Noto Sans Devanagari**.

```yaml
typography:
  display-lg:
    fontFamily: "Baskervville"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 76px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Baskervville"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Baskervville"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Baskervville"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Baskervville"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Baskervville"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Baskervville"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Recursive"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Recursive"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Recursive"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Recursive"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Recursive"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Recursive"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.6px
  label-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The desktop layout uses an asymmetrical **12-column Swiss editorial grid** (max-width `1360px`) with generous outer margins (`48px` on desktop, `20px` on mobile) and deliberate negative space. Sections alternate between open Lokta Cream spreads and full-bleed Sindoor Red or Deep Indigo bands. On mobile (`< 768px`), multi-column spreads collapse into a single editorial column with stepped-down `-mobile` display typography and simplified ornamental framing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Hierarchy is established through **tonal surface shifts** (`surface` -> `surface-container-low` -> `surface-container`) and **crisp 1px architectural hairlines** (`outline` / `outline-variant`) rather than drop shadows or blur. Interactive elements respond with immediate ink-color shifts or subtle border emphasis.

## Shapes

Inspired by Newari woodcarving frames and printed broadsheets, containers use **sharp, architectural corners** (`0px` to `4px`), reserving `full` pill radii strictly for small archival index tags or status dots.

```yaml
rounded:
  sm: 0px
  DEFAULT: 2px
  md: 4px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Animations are deliberate, calm, and tactile—like turning heavy Lokta paper or tracing an ink line. Interactive state changes land swiftly (`120ms`), while editorial reveals and expandable marginalia notes decelerate smoothly (`320ms`). All motion respects `prefers-reduced-motion` and animates only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Brand Mark & Ornamentation

- **Primary Wordmark:** A Thangka calligraphic **B** monogram with a Sindoor Red bindu dot paired with a **BIBEK CHAND** serif lockup (`images/bibek_chand_wordmark.jpg`, blended onto Lokta Cream via `mix-blend-multiply`).
- **Colophon Signature:** Handwritten brush-ink **Bibek Chand** signature (`images/bibek_chand_signature.jpg`) used in the Deep Indigo footer colophon.
- **Ornamental Watermark:** Seamless repeating Thangka/Paubha mandala, lotus, cloud, and endless-knot linework (`images/thangka_ornament_pattern.jpg`) layered at subtle opacity behind Hero, About, and Contact spreads.

## Voice & Content Strategy

- **Tone of voice:** Intellectual, warm, unhurried, and personal—never corporate or self-promotional. Writes like a thoughtful engineer keeping a public notebook.
- **Capitalisation:** Sentence case for headlines, essays, and conversational statements; lowercase **Samarkan** for primary navbar links; uppercase **Spline Sans Mono** strictly for archival coordinates, dates, and category indices (`NEPAL / DIGITAL ARCHIVE`).
- **Terminology:** Projects are framed as **Explorations**; writing is **Marginalia**; disciplines are **Hardware & Electronics**, **Software & Systems**, and **Research & Experiments**.
- **Numbers & Dates:** Devanagari numerals (`०२.`–`०५.`) for primary navigation sections; tabular monospace numerals (`tabular-nums`) for coordinates (`27.7172° N, 85.3240° E`), dates (`2026.12`), and archival plate indices (`01`–`05`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
