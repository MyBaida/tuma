---
name: "Tuma — Accra Errand Marketplace"
description: "Friendly, modern, trustworthy mobile design system for an errand marketplace in Accra, Ghana, built around vibrant violet, warm amber, and soft elevated white cards."
---

## Overview

Tuma is a mobile-first errand marketplace connecting people in Accra, Ghana who need everyday tasks handled—from pharmacy runs and queue waiting to parcel pickups—with trusted local helpers nearby. The interface feels warm, approachable, and dependable: crisp white cards (`18px` radius) float gently over a cool-tinted `#F4F5FB` canvas, anchored by a confident primary violet (`#5B3DF5`) and energetic amber (`#FFB020`) accents. Simple outline icons sit inside soft pastel tinted tiles, while pill-shaped buttons and clear GH₵ pricing make every action effortless to scan and trust.

## Colors

The palette preserves the core brand colors—**Primary Violet** (`#5B3DF5`) for primary actions and hero surfaces, **Accent Amber** (`#FFB020`) for key highlights and CTAs, **Background** (`#F4F5FB`) as the calm app canvas, **White Cards** (`#FFFFFF`) for elevated content, **Dark Text** (`#14142B`) for high-legibility headings and values, and **Secondary Text** (`#5E5E78`) for supporting metadata. Pastel tinted icon tiles give each errand category an immediate, friendly visual anchor without cluttering the card grid.

```yaml
colors:
  primary: "#5B3DF5"
  on-primary: "#FFFFFF"
  primary-soft: "#F3EEFF"
  on-primary-soft: "#2A009F"
  primary-container: "#E4DFFF"
  on-primary-container: "#170065"
  accent: "#FFB020"
  on-accent: "#14142B"
  accent-soft: "#FFEEDC"
  on-accent-soft: "#442B00"
  accent-container: "#FFDDB1"
  on-accent-container: "#291800"
  surface: "#F4F5FB"
  on-surface: "#14142B"
  surface-card: "#FFFFFF"
  on-surface-card: "#14142B"
  surface-muted: "#ECEEF8"
  on-surface-muted: "#5E5E78"
  secondary-text: "#5E5E78"
  outline: "#E2E4F0"
  outline-strong: "#C5C4E2"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-soft: "#DCFCE7"
  on-success-soft: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-soft: "#FFEDEA"
  on-error-soft: "#410002"
  tile-violet: "#EDE9FE"
  on-tile-violet: "#5B3DF5"
  tile-amber: "#FEF3C7"
  on-tile-amber: "#B45309"
  tile-mint: "#D1FAE5"
  on-tile-mint: "#047857"
  tile-rose: "#FFE4E6"
  on-tile-rose: "#BE123C"
  tile-sky: "#E0F2FE"
  on-tile-sky: "#0369A1"
  tile-peach: "#FFEDD5"
  on-tile-peach: "#C2410C"
```

## Typography

**Plus Jakarta Sans** is used across all display, headline, title, body, and label roles for its friendly geometric warmth and crisp legibility at small mobile sizes. All monetary amounts (`GH₵`), ratings, distances, and completion codes use `tabular-nums` so numbers align cleanly.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
```

## Layout & Spacing

Designed for a `390 x 844` portrait mobile viewport with a single-column fluid layout, `20px` horizontal page padding, and `16px` vertical rhythm between cards. Multi-column grids are reserved for the `3 x 2` service tile grid (`12px` gap). Fixed bottom navigation bars and sticky action footers sit above safe-area padding with matching bottom clearance on `<main>`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  page-x: 20px
  section: 24px
```

## Elevation & Depth

Hierarchy relies on clean tonal separation—crisp `#FFFFFF` cards against the `#F4F5FB` background—paired with soft, diffused ambient shadows tinted with deep indigo (`rgba(20, 20, 43, 0.06)`). Avoid heavy borders or dark drop shadows; use `1px` `#E2E4F0` hairlines only for subtle form inputs and dividers.

## Shapes

Generous, friendly corner radii define the tactile feel: `18px` for standard content cards and service tiles, `24px` for hero cards and bottom sheets, `14px` for pastel icon tiles and input fields, and `9999px` (pill) for all buttons, segmented toggles, and filter chips.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 14px
  card: 18px
  hero: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel snappy and reassuring. Button presses and toggle switches respond in `120ms` with ease-out deceleration; bottom sheets and modals enter in `240ms` on an asymmetric deceleration curve. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, clear, and neighborly—like a helpful friend in Osu or East Legon. Avoid robotic legalese or overly cute slang.
- **Capitalisation:** Sentence case for headings, buttons, and labels (e.g., `Post an errand`, `Allow counter-offers`, `Good afternoon, Ama`).
- **Terminology:** Use **Errand**, **Helper**, **Requester**, **Escrow / Held securely**, and **Completion code**.
- **Currency & Units:** Always format currency as `GH₵ 25` or `GH₵ 28.00` with a space after `GH₵`, and distances in `km` and `min`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
