---
name: "KAVIN — Digital Experience 2.0"
description: "Obsidian precision-instrument developer portfolio with metallic silver typography and restrained electric-blue accents."
colors:
  obsidian-ground: "#07080a"
  charcoal-surface: "#0d0f14"
  elevated-panel: "#131720"
  interactive-surface: "#191f2b"
  silver-bright: "#edf0f5"
  silver-mid: "#a6b0bf"
  silver-muted: "#7f8a9a"
  electric-blue: "#3b82f6"
  electric-blue-bright: "#60a5fa"
  primary-cta-fill: "#0f172a"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  chip: "3px"
  control: "4px"
  panel: "6px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.primary-cta-fill}"
    textColor: "{colors.silver-bright}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.elevated-panel}"
    textColor: "{colors.silver-bright}"
  button-secondary:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.silver-bright}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.silver-mid}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  surface-panel:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.silver-bright}"
    rounded: "{rounded.panel}"
    padding: "24px"
  tag-neutral:
    backgroundColor: "{colors.elevated-panel}"
    textColor: "{colors.silver-mid}"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
  tag-accent:
    backgroundColor: "{colors.primary-cta-fill}"
    textColor: "{colors.electric-blue-bright}"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
---

# Design System: KAVIN — Digital Experience 2.0

## Overview

**Creative North Star: "The Machined Precision Instrument"**

KAVIN — Digital Experience 2.0 is built around dark obsidian and matte charcoal planes divided by crisp titanium hairlines, paired with metallic silver typography and restrained electric-blue telemetry accents. Rather than relying on glowing neon borders, gradient-clipped display headlines, or uniform icon-card grids, visual authority comes from strict surface stepping, tabular technical specifications, and a selective interactive 3D Gyro-Monolith centerpiece.

The system balances technical proof with editorial breathing room: wide measures stay bounded between 65ch and 68ch, section rhythm alternates between flagship multi-column splits and single-pixel hairline ledgers, and motion stays disciplined under user reduced-motion preferences.

**Key Characteristics:**
- Deep obsidian ground with matte charcoal surface elevation and 1px titanium structural hairlines.
- Metallic silver value hierarchy engineered for WCAG AA+ readability on dark grounds.
- Electric-blue accent reserved strictly for active indicators, focus states, 3D edge highlights, and primary action edges.
- Self-hosted variable WOFF2 typography pairing Archivo display headings with Manrope body copy and JetBrains Mono tabular specs.

## Colors

The palette uses a restrained dark-neutral tonal ladder anchored by a single electric-blue accent role.

### Primary
- **Electric Blue** (`{colors.electric-blue}`): Used for the scroll-progress hairline, 3D calibration arc, and primary action border edges (`rgba(59, 130, 246, 0.42)`).
- **Electric Blue Bright** (`{colors.electric-blue-bright}`): Used for live availability dots, active index numbers, keyboard focus outlines (`2px solid`), and interactive link hover states.
- **Primary CTA Fill** (`{colors.primary-cta-fill}`): Deep midnight slate base behind primary actions so electric-blue edges stay crisp without neon bloom.

### Neutral
- **Obsidian Ground** (`{colors.obsidian-ground}`): Primary viewport canvas, sticky header backdrop, and footer ground.
- **Charcoal Surface** (`{colors.charcoal-surface}`): Structural panel ground for project spreads, specification ledgers, and secondary buttons.
- **Elevated Panel** (`{colors.elevated-panel}`): Nested callout blocks, technical stack tags, and secondary interactive hover fills.
- **Interactive Surface** (`{colors.interactive-surface}`): Active hover state tint across interactive panels.
- **Silver Bright** (`{colors.silver-bright}`): Primary headings, strong values, and active interactive labels.
- **Silver Mid** (`{colors.silver-mid}`): Body copy, project descriptions, and resting secondary navigation links.
- **Silver Muted** (`{colors.silver-muted}`): Section indices, tabular timestamps, footnotes, and field metadata labels.

### Named Rules
**The Restrained Signal Rule.** Electric-blue never floods background regions or decorative blurs; it marks only live state, focus, and primary action intent across less than 5% of the viewport.

**The No-Gradient-Text Rule.** Headings achieve emphasis through weight (`600`–`700`), scale (`clamp`), and bright silver contrast rather than gradient fills.

## Typography

**Display Font:** Archivo (self-hosted variable WOFF2, weights 400–700, fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Manrope (self-hosted variable WOFF2, weights 400–700, fallback `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (self-hosted variable WOFF2, weights 400–600, fallback `ui-monospace, SFMono-Regular, monospace`)

**Character:** Architectural grotesque geometry in Archivo gives headlines machined crispness at tight negative tracking, while Manrope preserves effortless legibility across long technical descriptions and JetBrains Mono aligns numerical indices (`tabular-nums`).

### Hierarchy
- **Display** (`700`, `clamp(2.4rem, 5.2vw, 4.5rem)`, `1.04`, `-0.035em`): Hero `<h1>` statement only.
- **Headline** (`600`, `clamp(1.75rem, 3.4vw, 2.75rem)`, `1.08`, `-0.03em`): Section `<h2>` headings paired laterally with `/01`–`/06` indices.
- **Title** (`600`, `1.125rem`–`1.875rem`, `1.2`, `-0.02em`): Project titles, service tracks, and drawer headings.
- **Body** (`400`, `1rem`–`1.0625rem`, `1.65`, `0em`): Narrative paragraphs capped at `68ch` max measure.
- **Label** (`400`–`500`, `0.6875rem`–`0.75rem`, `1.4`, `0.02em`–`0.12em`): Monospace stack tags, `<dt>` spec labels, and section indices.

### Named Rules
**The Side-Index Rule.** Section numbers (`/01`–`/06`) sit beside headings in a lateral grid rail or inline with list items—never stacked above headings as small uppercase eyebrows.

## Layout

Content lives inside a centered `80rem` (`1280px`) editorial container with fluid horizontal gutters (`clamp(1.25rem, 3.5vw, 3rem)`). Desktop spreads use a 12-column grid (`gap-8` to `gap-12`) with `py-20 md:py-28` (`80px`–`112px`) section pacing separated by full-bleed `1px` titanium hairlines (`rgba(216, 222, 233, 0.1)`).

Responsive breakpoints adapt fluidly from single-column `375px` mobile (with `44px` minimum touch targets and zero horizontal overflow) to 2-column tablet (`768px`) and 12-column desktop (`1024px+` / `1440px`), where `EngineeringSection` pins its summary rail at `lg:top-24`.

## Elevation & Depth

Depth is expressed through matte tonal stepping (`#07080a` ground → `#0d0f14` surface → `#131720` elevated) and crisp `1px` titanium borders (`rgba(216, 222, 233, 0.1)` resting, `rgba(216, 222, 233, 0.22)` strong) rather than heavy drop shadows. Only modal overlays (`CaseStudyDrawer`) pair a soft backdrop blur (`backdrop-blur-sm`) with a deep shadow (`shadow-2xl`) to establish overlay separation.

### Named Rules
**The Flat-Titanium Rule.** Panels and cards remain flat at rest with zero neon glow halos; elevation shifts happen via border contrast and subtle surface stepping.

## Shapes

The form language uses crisp architectural radii: `3px` for technical tags, `4px` for interactive buttons and header controls, `6px` for structural panels, and `9999px` strictly for `6px` status indicator dots and orbital 3D fallback rings. Photographic media (`profile.jpg`) is framed cleanly in a `1:1` square architectural container with zero circular or polygonal clipping masks.

## Components

### Buttons
- **Shape:** Sharp architectural control (`4px` radius), minimum `44px` height on `md` (`10px 20px`) and `40px` on `sm` (`8px 16px`).
- **Primary:** `#0f172a` fill, `#edf0f5` label, `1px` electric-blue edge (`rgba(59, 130, 246, 0.42)`).
- **Hover / Focus:** Shifts to `#131f38` with brightened `#60a5fa` border; `:focus-visible` renders a `2px solid #60a5fa` outline with `3px` offset.
- **Secondary / Ghost:** Secondary uses `#0d0f14` fill with `rgba(216, 222, 233, 0.22)` border; Ghost uses transparent background with `#a6b0bf` text brightening on hover.

### Chips
- **Style:** Monospace `12px` (`0.75rem`) labels inside `#131720` background, `1px` titanium hairline border, `3px` radius, `4px 10px` padding.
- **State:** Neutral by default; accent variant uses `rgba(59, 130, 246, 0.12)` tint and `#60a5fa` text for active status.

### Cards / Containers
- **Corner Style:** `6px` radius (`surface-panel`).
- **Background:** `#0d0f14` with internal nested zones in `#07080a` (at `65%` opacity) or `#131720`.
- **Shadow Strategy:** Flat at rest; border and `1px` `divide-y` internal rules define hierarchy.
- **Border:** `1px solid rgba(216, 222, 233, 0.1)` (or `0.22` on featured spreads).
- **Internal Padding:** `24px` (`p-6`) to `40px` (`md:p-10`).

### Navigation
- Sticky `64px`–`72px` header on `#07080a` (`90%` opacity + `backdrop-blur-md`), bottom `1px` electric-blue scroll-progress indicator, inline `K` monogram, numbered desktop links (`01`–`06`), and a full-height mobile drawer rendered outside the `backdrop-filter` header so `position: fixed` spans the full viewport cleanly.

### Case Study Drawer & 3D Gyro-Monolith
- Slide-over `CaseStudyDrawer` (`max-w-2xl`) traps `Tab` focus, dismisses on `Escape` or backdrop click, locks body scroll, and restores focus to the triggering `View Case Study` button.
- `HeroCanvas` lazy-loads the Three.js / R3F `PrecisionCore` scene over an immediately visible `HeroStaticFallback`, crossfading over `500ms` once the first WebGL frame paints and pausing `frameloop` via `IntersectionObserver` when scrolled out of view.

## Do's and Don'ts

### Do:
- **Do** use CSS custom properties from `tokens.css` for every obsidian surface, silver ink step, and electric-blue state.
- **Do** keep body paragraphs under `68ch` and maintain `>= 4.5:1` contrast for all body text on `#07080a` and `#0d0f14`.
- **Do** render `HeroStaticFallback` immediately on cold load and skip loading WebGL chunks when `prefers-reduced-motion` is enabled.

### Don't:
- **Don't** place small uppercase eyebrow kickers above section or hero headings.
- **Don't** apply gradient text fills, glowing box-shadow halos, or one-sided left accent bars on rounded containers.
- **Don't** clip `profile.jpg` with circular or polygonal CSS masks, or place `position: fixed` drawers inside `backdrop-filter` ancestors.
