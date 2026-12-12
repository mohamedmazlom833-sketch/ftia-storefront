---
name: "NOVAFORM Precision Tech"
description: "Industrial dark-mode tech hardware and electronics e-commerce system uniting precision configurators, rapid catalog discovery, and tactile hardware showcases."
---

## Overview

NOVAFORM Precision Tech is an e-commerce design system built for enthusiasts shopping for mice, mechanical keyboards, smartphones, speakers, and headphones. It fuses the high-craft industrial atelier precision of custom hardware builders with the immediate scannability of a modern electronics storefront and the clean product-pillar clarity of a hardware brand showcase.

The visual personality is **technical, tactile, and high-contrast**: deep matte charcoal surfaces (`#111318` to `#282A2F`) frame hardware photography without pure-black halation, punctuated by precision safety-orange (`#FF6B1A`) primary actions and electric cyan (`#00A2E6`) technical telemetry accents. An alternating warm light-neutral band (`#F9F9FF`) is reserved for the interactive Gear Builder studio to echo industrial CAD/atelier spec sheets.

## Colors

The palette anchors on deep matte charcoal surfaces in dark mode, paired with high-visibility safety-orange for primary commerce actions (Add to Cart, Build Yours) and electric cyan for hardware specs, guarantees, and secondary highlights.

- **Primary & Primary Container:** Safety orange (`#FF6B1A`) drives primary purchase CTAs and active configurator states; warm peach (`#FFB596`) serves as high-contrast primary text/icons on dark surfaces.
- **Secondary:** Electric cyan (`#89CEFF` / `#00A2E6`) highlights technical specs, warranty badges, and interactive telemetry.
- **Surfaces:** Tiered matte charcoal (`#0C0E13` lowest, `#111318` base, `#1E2025` container, `#282A2F` elevated) in dark mode, with crisp light studio surfaces (`#F9F9FF`, `#EDEDF4`) for high-contrast configurator sections.

```yaml
colors:
  success: "#22C55E"
  on-success: "#052E16"
  warning: "#F59E0B"
  on-warning: "#451A03"
  light:
    primary: "#A43E00"
    on-primary: "#FFFFFF"
    primary-container: "#FF6B1A"
    on-primary-container: "#2A0C00"
    secondary: "#006591"
    on-secondary: "#FFFFFF"
    secondary-container: "#39B8FD"
    on-secondary-container: "#002B40"
    tertiary: "#006493"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#F9F9FF"
    on-background: "#1A1C21"
    surface: "#F9F9FF"
    surface-container-low: "#F3F3FA"
    surface-container: "#EDEDF4"
    surface-container-high: "#E8E7EF"
    surface-container-highest: "#E2E2E9"
    on-surface: "#1A1C21"
    on-surface-variant: "#5A4137"
    outline: "#8E7165"
    outline-variant: "#D4C2BA"
  dark:
    primary: "#FFB596"
    on-primary: "#581E00"
    primary-container: "#FF6B1A"
    on-primary-container: "#260A00"
    secondary: "#89CEFF"
    on-secondary: "#00344D"
    secondary-container: "#00A2E6"
    on-secondary-container: "#002236"
    tertiary: "#8DCDFF"
    on-tertiary: "#00344F"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#111318"
    on-background: "#E2E2E9"
    surface: "#111318"
    surface-container-lowest: "#0C0E13"
    surface-container-low: "#1A1C21"
    surface-container: "#1E2025"
    surface-container-high: "#282A2F"
    surface-container-highest: "#33353A"
    on-surface: "#E2E2E9"
    on-surface-variant: "#C6C6CD"
    outline: "#8F9097"
    outline-variant: "#45474C"
```

## Typography

NOVAFORM pairs **Alata** (geometric sans) for crisp, architectural headlines with **Instrument Sans** (neo-grotesque) for high-legibility product copy, specs, and UI controls, and **Spline Sans Mono** for prices, SKUs, switch force ratings, and technical readouts.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The storefront uses a **12-column Fixed-Max-Width Grid** (`max-w-[1360px]`) centered on desktop (`1280px+`) with generous `24px`–`32px` page margins, collapsing smoothly to a single-column or 2-column fluid grid on mobile (`390px`). Spacing follows a strict `4px`/`8px` base unit.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface-container-lowest` -> `surface-container` -> `surface-container-high`) paired with subtle `1px` `outline-variant` borders (`#45474C`) rather than heavy drop shadows. Interactive product cards and configurator tiles lift slightly on hover with a crisp border highlight.

## Shapes

Hardware precision calls for **tight, machined corners**: `4px` on badges and spec tags, `8px` on buttons and form inputs, `12px` on product cards and configurator panels, and `9999px` only on status pills or carousel dots.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical—hover states and filter transitions snap in `120ms` (`ease-out`), while the shopping cart drawer slides in over `220ms` (`cubic-bezier(0.2, 0, 0, 1)`). Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, technical, and confident—built for hardware enthusiasts. Avoid marketing fluff ("Reimagine", "Seamlessly", "Elevate").
- **Capitalisation:** Title Case for navigation, category names, and product titles; Sentence case for descriptions and support copy.
- **Action Labels:** Clear verb-noun commerce labels (`Add to Cart`, `Configure Build`, `Compare Specs`, `Send Message`).
- **Numbers:** Always use `tabular-nums` (`Spline Sans Mono`) for prices (`$129.00`), ratings (`4.9`), polling rates (`8,000 Hz`), and cart totals.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
