# Design System: Creative Landing Page

## Intent
This design system captures the visual language used in the current landing page so it can be reused consistently across future pages, components, and product surfaces.

The page expresses a premium, dark, editorial brand with red-accent energy, dense contrast, and layered motion. It aims to feel cinematic and expensive rather than playful or corporate.

## Brand Personality
- Confident
- Modern
- Art-directed
- Minimal
- High-end
- Slightly aggressive in contrast and motion

## Visual Direction
- Dark-first UI with near-black surfaces
- Monochrome base palette with a single vivid red accent
- Oversized typography used as a compositional device
- Dashed and hairline borders for structure
- Soft glows and blurred gradients for depth
- Cards that feel architectural rather than soft or consumer-friendly

## Core Tokens

### Color
Primary page colors inferred from the implementation:

```css
:root {
  --color-bg: #000000;
  --color-surface-1: #18181b; /* zinc-900 family */
  --color-surface-2: rgba(24, 24, 27, 0.4);
  --color-border: rgba(255, 255, 255, 0.05);
  --color-border-strong: #27272a; /* zinc-800 family */
  --color-text-primary: #ffffff;
  --color-text-secondary: #a1a1aa; /* zinc-400 */
  --color-text-muted: #71717a; /* zinc-500 */
  --color-accent: #ef233c;
  --color-accent-warm: #ff7f51;
  --color-accent-soft: rgba(239, 35, 60, 0.1);
  --color-accent-glow: rgba(220, 38, 38, 0.4);
}
```

Usage guidance:
- Use `--color-bg` for canvas and dominant negative space.
- Use `--color-surface-1` and `--color-surface-2` for cards and elevated regions.
- Use `--color-accent` sparingly for emphasis, active states, and conversion actions.
- Avoid introducing additional brand colors unless they serve content meaning.

### Typography
Observed font usage:
- `Manrope` for hero, section headings, pricing, and branded moments
- `Inter` for body copy, nav, labels, and utility text
- Occasional serif usage for highlighted strategy copy

Recommended type scale:

```css
:root {
  --font-display: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-editorial: Georgia, "Times New Roman", serif;

  --text-hero: clamp(3.75rem, 8vw, 8rem);
  --text-display: clamp(2.5rem, 6vw, 4.5rem);
  --text-h2: 3rem;
  --text-h3: 2rem;
  --text-body-lg: 1.25rem;
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;
}
```

Typography rules:
- Headlines should feel condensed through tight tracking, not by using a condensed font.
- Body text stays understated and cool-toned.
- Small uppercase labels are used as framing devices.
- One highlighted word or phrase per headline can receive accent color or gradient treatment.

### Spacing
The page relies on generous section spacing and roomy cards.

Suggested spacing scale:

```css
:root {
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;
}
```

Layout rules:
- Major sections should breathe with `5rem` to `8rem` vertical rhythm.
- Cards typically use `2rem` internal padding.
- Hero and pricing benefit from larger horizontal breathing room than dense content sections.

### Radius
- Default card radius: `0`
- Elevated action/button radius: `8px` to `12px`
- Pills/badges: full radius

This sharp-edged system is part of the brand language. Rounded corners should be used intentionally, mostly for interactive affordance.

### Borders
- Hairline white borders at very low opacity
- Dashed borders for structural blocks
- Accent border treatments on interactive hover states
- Gradient border effects reserved for primary CTA moments

## Layout System

### Containers
- Navigation max width: about `80rem`
- Main content max width: about `80rem`
- Hero content max width: about `64rem`
- Use centered containers with narrow gutters on mobile and relaxed gutters on desktop

### Grids
- Hero: single-column centered stack
- Features: asymmetric bento grid
- Testimonials: masonry-like three-column stack
- Pricing: 12-column layout with 3-card split
- Contact: 5/7 two-column layout on desktop
- Footer: multi-column information grid

The system favors asymmetry and stagger, not perfectly uniform card decks.

## Components

### Navigation
- Frosted black bar with strong shadow and subtle border treatment
- Minimal link styling
- Primary action button on the right

### Hero Badge
- Small pill with low-opacity white gradient background
- Tiny red live-status dot
- Used for availability or current state

### Primary CTA
- Black core with luminous radial white glow
- Strong hover transition
- Text and icon centered
- Feels premium and intentional, not flat

### Secondary CTA
- Dark shell with animated red-orange glow sweep
- Slightly more expressive than the primary CTA
- Used for contact or secondary conversion

### Feature Cards
- Mix of black and translucent zinc surfaces
- Strong typographic headers
- Built-in visual vignette or micro-demo
- Hover state subtly increases border contrast and internal movement

### Testimonial Cards
- Neutral dark cards
- One featured card with larger quote and stronger contrast
- Mixed formats: quote card, social-style short post, starred review

### Pricing Cards
- Tall, structured, and highly legible
- Popular tier gets brighter contrast and a red badge
- Benefit lists use icon-led scanning

### Form Fields
- Underlined inputs on transparent background
- Floating label interaction
- Accent border on focus
- Minimal chrome, high clarity

### Footer
- Grid-based, editorial, and heavily structured by borders
- Large outlined brand wordmark used as a closing motif

## Motion System

### Principles
- Motion should reveal, not distract.
- Nearly all animation should support perceived polish and hierarchy.
- Hover motion is restrained and directional.

### Current Motion Patterns
- `fadeSlideIn` reveal on scroll
- marquee logo scroll
- rotating conic-border CTA glow
- shimmer sweep across buttons
- subtle card lift and internal translation
- blur and glow atmospherics

### Recommended Motion Specs
- Entrance duration: `700ms` to `1200ms`
- Hover duration: `250ms` to `500ms`
- Easing: use soft-out curves such as `cubic-bezier(0.16, 1, 0.3, 1)`
- Respect `prefers-reduced-motion` by disabling:
  - marquee auto-scroll
  - blur-heavy animation
  - infinite button spins
  - scroll-triggered stagger where possible

## Imagery and Iconography
- Use monochrome or desaturated imagery unless accent color serves a clear purpose
- Headshots should feel editorial, not stock-heavy
- Use Lucide for line icons and Iconify only when brand marks are required
- Brand logos should be verified and stylistically normalized

## Content Style
- Short, confident, outcome-first copy
- Avoid inflated or obviously generic superlatives
- Prefer concrete phrases like:
  - `Launch-ready brand systems`
  - `High-converting marketing sites`
  - `Fast design support for ambitious teams`
- Keep testimonial and pricing language grounded in the same business model

## Accessibility Guidance
- Ensure muted text still passes contrast over black and translucent surfaces
- Avoid using color alone to indicate active state
- Preserve visible focus rings on all buttons and links
- Keep body copy at comfortable line length and line height
- Ensure floating labels remain readable and do not depend on placeholder behavior alone

## Implementation Notes
- The page currently mixes repeated font imports and inline styles; future implementation should normalize these into reusable tokens and utility classes.
- Decorative glows and blurs should be centralized into reusable patterns to reduce duplication.
- CTA variants should become first-class components rather than one-off button builds.
- Border, surface, and glow rules are strong enough to support a reusable page system for:
  - homepage
  - case study page
  - about page
  - pricing page
  - contact page

## Recommended System Decisions
- Treat this as a dark-mode-only brand unless a true light theme is designed from first principles.
- Keep red as the only primary accent.
- Use `Manrope + Inter` as the default pairing.
- Preserve the sharp-edged card system.
- Limit novelty effects to hero, premium CTAs, and featured sections so the rest of the interface stays credible.
