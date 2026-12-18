---
name: "Mimo Animal — Veterinaria & Estética"
description: "Warm, organic, editorial design system for Mimo Animal, a modern veterinary clinic and pet grooming salon in Argentina."
---

## Overview

Mimo Animal combines clinical trust with genuine warmth and playful personality. Designed for pet owners in Argentina, the visual language pairs calm cream and sage-green surfaces with soft coral accents, rounded friendly typography, organic blob shapes, and layered photography. The experience feels alive through purposeful motion—progressive scroll reveals, staggered card entrances, gentle floating accents, subtle paw-print trails, and tactile micro-interactions—while remaining refined, legible, and accessible rather than childish or sterile.

## Colors

The palette is anchored in warm **Crema** (`#F8F4EC`) and **Beige** (`#E8E1D5`) surfaces, paired with **Verde profundo** (`#344C40`) for primary trust actions and footer grounding, **Verde salvia** (`#A9B9A0`) for soothing botanical sections, and **Coral** (`#D68B69`) plus **Durazno** (`#E9B5A0`) for warm calls to action and highlights. All body text uses **Marrón oscuro** (`#514B43`) or deep forest tones to maintain WCAG AA contrast.

```yaml
colors:
  verde-salvia: "#A9B9A0"
  verde-profundo: "#344C40"
  crema: "#F8F4EC"
  beige: "#E8E1D5"
  durazno: "#E9B5A0"
  coral: "#D68B69"
  marron-oscuro: "#514B43"
  primary: "#344C40"
  on-primary: "#FFFFFF"
  primary-container: "#CDE9D9"
  on-primary-container: "#082016"
  secondary: "#D68B69"
  on-secondary: "#1F1B14"
  secondary-container: "#E9B5A0"
  on-secondary-container: "#351000"
  tertiary: "#A9B9A0"
  on-tertiary: "#121F0E"
  tertiary-container: "#D7E8CD"
  on-tertiary-container: "#121F0E"
  surface: "#F8F4EC"
  surface-container-low: "#F9EFE4"
  surface-container: "#E8E1D5"
  surface-container-high: "#EBE1D6"
  surface-container-highest: "#DDD5C7"
  on-surface: "#514B43"
  on-surface-variant: "#4C463E"
  outline: "#7D766D"
  outline-variant: "#CEC5BB"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Nunito** brings rounded, approachable warmth to display titles and section headings without losing editorial polish. **Commissioner** provides clean, highly legible humanist sans-serif body copy and form labels. **Source Code Pro** is reserved for schedules, phone numbers, or metadata when needed.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.4px
  display-md:
    fontFamily: "Nunito"
    fontSize: 42px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.15px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

The landing page uses a **Fixed-Max-Width Grid** (max `1240px`) on desktop with generous section breathing room and a **Fluid Grid** on mobile (`16px`–`24px` horizontal padding). Sections alternate rhythm between asymmetrical editorial splits, layered photo collages, and focused single-panel forms. An `8px` base spacing grid keeps vertical cadence consistent.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section-y: 80px
  page-margin: 24px
```

## Elevation & Depth

Depth is created through **tonal surface layering** (`crema` → `beige` → `verde-salvia` tints) paired with **soft ambient shadows** tinted with warm brown/green undertones rather than harsh black drop shadows. Floating badges, overlapping photo frames, and organic SVG blobs create editorial depth without visual clutter.

## Shapes

Corners are generously rounded and friendly, echoing organic pebbles and soft pet cushions. Interactive buttons and pill tags use full pill radii (`9999px`), while service cards and photo frames use `16px` to `32px` radii. Decorative background shapes use irregular organic curves.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 28px
  xl: 36px
  full: 9999px
```

## Motion & Micro-interaction

Motion is natural, warm, and varied in rhythm—never mechanical or overly bouncy. Interactive controls respond immediately (`180ms`), cards and photos glide smoothly on hover (`320ms`), and scroll-triggered section reveals decelerate gently (`650ms`) with staggered delays (`90ms`–`120ms`). Ambient decorative elements (floating paw prints, organic shapes, subtle pet tail/ear sways) move slowly (`4000ms`–`6000ms`) and never compete with reading. All animations strictly animate `transform` and `opacity` (plus color/border transitions) and respect `prefers-reduced-motion: reduce`.

```yaml
motion:
  micro-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  card-lift:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  reveal-enter:
    duration: 650ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  drawer-slide:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  float-ambient:
    duration: 5000ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

- **Tone of voice:** Cercano, cálido, natural y profesional, adaptado al español rioplatense de Argentina (uso de *vos*: "Conocé", "Solicitá", "Contanos", "Estamos acá"). Evita tecnicismos fríos o frases genéricas vacías.
- **Capitalisation:** Sentence case en títulos, botones, navegación y etiquetas ("Solicitar turno", "Un día de spa para ellos").
- **Terminology:** "Mascota" o "compañero", "turno" (nunca "cita"), "baño y peluquería" (nunca "estética canina" como término frío), "atención veterinaria".
- **Button and action labels:** Verbos claros orientados a la acción ("Solicitar turno por WhatsApp", "Reservar baño", "Conocé nuestros servicios").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
