---
version: "alpha"
name: "Digital Excellence Platform"
description: "Digital Excellence Dashboard Section is designed for demonstrating application workflows and interface hierarchy. Key features include clear information density, modular panels, and interface rhythm. It is suitable for product showcases, admin panels, and analytics experiences."
colors:
  primary: "#EF233C"
  secondary: "#34D399"
  tertiary: "#10B981"
  neutral: "#FFFFFF"
  background: "#EF233C"
  surface: "#FFFFFF"
  text-primary: "#FFFFFF"
  text-secondary: "#71717A"
  border: "#FFFFFF"
  accent: "#EF233C"
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: "72px"
    fontWeight: 300
    lineHeight: "72px"
    letterSpacing: "-0.05em"
  body-md:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 300
    lineHeight: "22.75px"
  label-md:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  md: "0px"
spacing:
  base: "4px"
  sm: "2px"
  md: "4px"
  lg: "8px"
  xl: "10px"
  gap: "6px"
  card-padding: "12px"
  section-padding: "24px"
components:
  button-primary:
    backgroundColor: "#000000"
    textColor: "{colors.neutral}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "12px"
  button-secondary:
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
    padding: "10px"
  button-link:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "0px"
  card:
    backgroundColor: "#0A0A0A"
    rounded: "{rounded.md}"
    padding: "24px"
---

## Overview

- **Composition cues:**
  - Layout: Grid
  - Content Width: Bounded
  - Framing: Glassy
  - Grid: Strong

## Colors

The color system uses dark mode with #EF233C as the main accent and #FFFFFF as the neutral foundation.

- **Primary (#EF233C):** Main accent and emphasis color.
- **Secondary (#34D399):** Supporting accent for secondary emphasis.
- **Tertiary (#10B981):** Reserved accent for supporting contrast moments.
- **Neutral (#FFFFFF):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Background: #EF233C; Surface: #FFFFFF; Text Primary: #FFFFFF; Text Secondary: #71717A; Border: #FFFFFF; Accent: #EF233C

- **Gradients:** bg-gradient-to-r from-transparent to-transparent via-white/10

## Typography

Typography relies on Inter across display, body, and utility text.

- **Display (`display-lg`):** Inter, 72px, weight 300, line-height 72px, letter-spacing -0.05em.
- **Body (`body-md`):** Inter, 14px, weight 300, line-height 22.75px.
- **Labels (`label-md`):** Inter, 12px, weight 400, line-height 16px.

## Layout

Layout follows a grid composition with reusable spacing tokens. Preserve the grid, bounded structural frame before changing ornament or component styling. Use 4px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a grid / bounded composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Grid
- **Content width:** Bounded
- **Base unit:** 4px
- **Scale:** 2px, 4px, 8px, 10px, 12px, 16px, 20px, 24px
- **Section padding:** 24px, 32px, 84px
- **Card padding:** 12px, 14px, 16px, 20px
- **Gaps:** 6px, 8px, 12px, 16px

## Elevation & Depth

Depth is communicated through glass, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as glass first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Glass
- **Borders:** 1px #FFFFFF; 8px #1A1A1A
- **Shadows:** rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px; rgb(255, 255, 255) 0px 0px 0px 0px, rgba(255, 255, 255, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px
- **Blur:** 12px, 24px

### Techniques
- **Gradient border shell:** Use a thin gradient border shell around the main card. Wrap the surface in an outer shell with 0px padding and a 12px radius. Drive the shell with none so the edge reads like premium depth instead of a flat stroke. Keep the actual stroke understated so the gradient shell remains the hero edge treatment. Inset the real content surface inside the wrapper with a slightly smaller radius so the gradient only appears as a hairline frame.

## Shapes

Shapes rely on a tight radius system anchored by 2px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 2px, 12px, 40px, 9999px
- **Icon treatment:** Linear
- **Icon sets:** Solar

## Components

Anchor interactions to the detected button styles. Reuse the existing card surface recipe for content blocks.

### Buttons
- **Primary:** background #000000, text #FFFFFF, radius 0px, padding 12px, border 1px solid rgba(255, 255, 255, 0.05).
- **Secondary:** text #FFFFFF, radius 0px, padding 10px, border 1px solid rgba(255, 255, 255, 0.1).
- **Links:** text #71717A, radius 0px, padding 0px, border 0px solid rgb(229, 231, 235).

### Cards and Surfaces
- **Card surface:** background #0A0A0A, border 0px solid rgb(229, 231, 235), radius 0px, padding 24px, shadow none.
- **Card surface:** border 1px solid rgba(255, 255, 255, 0.1), radius 0px, padding 24px, shadow none, blur 12px.
- **Card surface:** border 1px solid rgba(255, 255, 255, 0.1), radius 0px, padding 16px, shadow none, blur 12px.

### Iconography
- **Treatment:** Linear.
- **Sets:** Solar.

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 4px rhythm.
- Do reuse the Glass surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 2px, 12px, 40px, 9999px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't mix unrelated shadow or blur recipes that break the current depth system.
- Don't exceed the detected expressive motion intensity without a deliberate reason.

## Motion

Motion feels expressive but remains focused on interface, text, and layout transitions. Timing clusters around 300ms and 150ms. Easing favors ease and 0. Hover behavior focuses on text and color changes. Scroll choreography uses GSAP ScrollTrigger for section reveals and pacing.

**Motion Level:** expressive

**Durations:** 300ms, 150ms, 1000ms, 700ms, 2000ms

**Easings:** ease, 0, 1), cubic-bezier(0.4, 0.2, cubic-bezier(0

**Hover Patterns:** text, color, stroke

**Scroll Patterns:** gsap-scrolltrigger
