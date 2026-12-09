# Landing Page Structure for Figma

## Purpose
This file translates the landing page into a Figma-friendly structure document. Use it as the blueprint for wireframes, section planning, frame setup, and content hierarchy before moving into visual design.

This is not the visual system itself. It is the page architecture and narrative flow.

## Recommended Narrative
The page should tell this story from top to bottom:

1. Get attention with a strong positioning statement
2. Clarify what the studio does
3. Show why the visitor should trust it
4. Explain services and engagement models
5. Reduce hesitation with proof and pricing
6. End with a clear, low-friction contact action

## Recommended Section Order

1. Fixed Navigation
2. Hero
3. Trust / Social Proof Strip
4. Services / Capabilities
5. Featured Work or Case Studies
6. Testimonials
7. Pricing / Engagement Models
8. Process or FAQ
9. Contact CTA + Form
10. Footer

Note:
The current page does not include a proper case-study section or FAQ/process section. For Figma, both should be added because they help bridge the gap between visual appeal and conversion clarity.

## Frame Setup

### Desktop Frame
- Width: `1440`
- Base content container: `1280`
- Outer side padding: `80`
- Section spacing: `96` to `160`

### Tablet Frame
- Width: `1024`
- Base content container: `896`
- Outer side padding: `48`

### Mobile Frame
- Width: `390`
- Base content container: `100%`
- Outer side padding: `20`
- Reduce decorative complexity before reducing information clarity

## Wireframe Structure

### 1. Fixed Navigation
Purpose:
Keep brand visible and provide quick access to key sections and CTA.

Content:
- Brand/logo
- Nav links:
  - Work
  - Services
  - About
  - Contact
- Utility link or small CTA:
  - Hire Me / Book Call

Figma notes:
- Build as a reusable component
- Make desktop and mobile variants
- Mobile should use a menu drawer or overlay

### 2. Hero
Purpose:
Communicate positioning and drive the first action.

Content:
- Availability/status badge
- Main headline
- Supporting paragraph
- Primary CTA: `View Portfolio`
- Secondary CTA: `Contact Me` or `Book Call`
- Optional proof microcopy: `Trusted by...`

Recommended hierarchy:
- Eyebrow or badge
- H1
- Supporting paragraph
- CTA row
- Secondary trust line

Figma notes:
- Create multiple headline options
- Test one concise version and one editorial version
- Keep CTA group close to the subcopy

### 3. Trust / Social Proof Strip
Purpose:
Quickly build credibility without forcing deep reading.

Content options:
- Client logos
- Mini proof stats
- Press mentions
- Short statement like `Trusted by teams building ambitious digital products`

Figma notes:
- Use a horizontally repeating strip or stat row
- If logos are weak or unverified, replace with outcomes or metrics

### 4. Services / Capabilities
Purpose:
Explain what the studio actually does.

Content:
- Section heading
- Short intro paragraph
- 4 to 6 capability cards

Suggested cards:
- Brand Identity
- Web Design
- Strategy
- Art Direction
- Content Production
- Development or Launch Support

Card structure:
- Service title
- One-line value statement
- Small visual or diagram
- Optional CTA or link

Figma notes:
- Bento layout on desktop
- Stacked cards on mobile
- Make one featured card larger for emphasis

### 5. Featured Work / Case Studies
Purpose:
Show real output and bridge promise to evidence.

Content:
- Section heading
- 2 to 3 featured projects

Each case study should include:
- Project/client name
- Short challenge
- What was delivered
- Outcome or result
- Thumbnail/mockup
- CTA: `View Case Study`

Figma notes:
- This section is missing from the current page but strongly recommended
- Build a repeatable case-study card component
- Consider one featured large card and two smaller cards

### 6. Testimonials
Purpose:
Provide social validation and reduce risk.

Content:
- Section heading
- 3 to 6 testimonial cards
- Mix of:
  - detailed quote
  - short social-style quote
  - featured testimonial

Card structure:
- Quote
- Person name
- Role
- Company
- Optional avatar

Figma notes:
- Keep layout varied, but not chaotic
- One testimonial should feel hero-worthy
- Ensure tone matches the business model

### 7. Pricing / Engagement Models
Purpose:
Help visitors self-qualify and understand the buying model.

Content:
- Section heading
- Intro paragraph
- 3 pricing cards

Suggested plans:
- Growth
- Scale
- Custom

Per card:
- Plan name
- Audience fit
- Price or starting price
- Included scope
- Response time
- CTA

Figma notes:
- Make the middle plan visually dominant
- If there is a monthly/quarterly toggle, design it only if it will actually function
- Add a note below cards for reassurance: cancel anytime, onboarding timeline, etc.

### 8. Process or FAQ
Purpose:
Reduce friction before contact.

Option A: Process
- Discover
- Define
- Design
- Deliver

Option B: FAQ
- Who is this for?
- How fast do projects start?
- What is included in a monthly engagement?
- Do you also develop?
- How do communication and revisions work?

Figma notes:
- Choose one depending on strategy
- If the audience is high-intent but uncertain, FAQ is stronger
- If the audience needs confidence in execution, process is stronger

### 9. Contact CTA + Form
Purpose:
Convert the visitor once confidence is established.

Content:
- Strong heading
- Reassurance paragraph
- Contact form

Fields:
- Name
- Email
- Project Type / Budget
- Project Details

CTA:
- `Start Conversation`

Figma notes:
- Keep the left side emotional and the right side practical
- On mobile, stack copy above form
- Consider adding a short response-time promise below the button

### 10. Footer
Purpose:
Close the experience with navigation, brand reinforcement, and utility links.

Content:
- Logo/brand block
- Short brand statement
- Social links
- Navigation columns
- Legal links
- Large decorative brand wordmark

Figma notes:
- Build as a structured grid
- Footer should feel like a designed ending, not an afterthought

## Suggested Content Hierarchy

### Highest Priority
- Headline
- Primary CTA
- Core service offer
- Proof
- Contact path

### Medium Priority
- Pricing details
- Testimonials
- Process explanation

### Lower Priority
- Decorative labels
- Secondary links
- Legal and utility navigation

## Recommended Figma Pages

1. `01 Sitemap`
2. `02 Low-Fi Wireframes`
3. `03 Content Structure`
4. `04 Components`
5. `05 Visual Exploration`
6. `06 Final Landing Page`
7. `07 Responsive`

## Recommended Component List for Figma
- Navigation
- CTA buttons
- Section header block
- Badge / status pill
- Service card
- Case study card
- Testimonial card
- Pricing card
- Form field
- Footer column

## Desktop Wireframe Outline

```text
NAV
HERO
TRUST STRIP
SERVICES GRID
CASE STUDIES
TESTIMONIALS
PRICING
PROCESS / FAQ
CONTACT
FOOTER
```

## Mobile Wireframe Outline

```text
NAV
HERO
TRUST
SERVICES
CASE STUDIES
TESTIMONIALS
PRICING
FAQ / PROCESS
CONTACT
FOOTER
```

## What To Improve From The Current Page
- Add a dedicated case-study section
- Add either process or FAQ
- Remove or fix placeholder links
- Make the messaging consistently studio-focused
- Make pricing logic more believable and more clearly tied to delivery
- Replace generic proof with real proof

## Best Next Step in Figma
Start by building low-fidelity wireframes for all 10 sections using this document, then apply the visual decisions from `design.md`, and finally align the messaging and product logic using `PRD.md`.
