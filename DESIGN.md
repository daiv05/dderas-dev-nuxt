---
name: DDeras
description: A calm single-column engineer portfolio whose only rich object is a live embedding space of the site's own writing.
colors:
  paper: "#fcfcfb"
  ink: "#111113"
  muted: "#5f5f67"
  rule: "rgba(17, 17, 19, 0.1)"
  accent: "#2457d6"
  on-accent: "#ffffff"
  canvas: "#f4f4f2"
  signal: "#0f8a7e"
  leaf: "#7a6a1f"
  paper-dark: "#0b0b0c"
  ink-dark: "#ececee"
  muted-dark: "#a0a0a8"
  rule-dark: "rgba(236, 236, 238, 0.1)"
  accent-dark: "#7aa2ff"
  on-accent-dark: "#0b0b0c"
  canvas-dark: "#111113"
  signal-dark: "#4cc3b3"
  leaf-dark: "#c9b75a"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 5vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "'ss01', 'cv11'"
  row-name:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
  small:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  numeric:
    fontFamily: "Geist, ui-sans-serif, Segoe UI, sans-serif"
    letterSpacing: "-0.01em"
    fontFeature: "'tnum'"
  code:
    fontFamily: "Geist Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontWeight: 400
rounded:
  sm: "6px"
  control: "8px"
  md: "10px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2rem)"
  section: "clamp(3.5rem, 8vw, 5.5rem)"
  row: "1rem"
  column: "42rem"
  wide: "60rem"
  reading: "68ch"
  nav-height: "3.75rem"
components:
  button-solid:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.small}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
  query-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 0.8rem"
  chip:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.7rem"
  space-stage:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    height: "clamp(20rem, 50vw, 34rem)"
  nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    typography: "{typography.small}"
    height: "{spacing.nav-height}"
---

# Design System: DDeras

## Overview

**Creative North Star: "The Quiet Column"**

A calm, single-column engineer portfolio in the category standard: neutral grayscale ground, one sans family, one blue, and content laid out as hairline-separated rows. Everything is plain text at reading size except one rich object, the live embedding space, which breaks out of the column to a wider measure and carries the only color variety on the page. The system earns its character through restraint and finish, not ornament.

Density is relaxed and vertical. Sections are separated by generous gaps rather than rules or numbers; within a section, items are rows divided by single 1px hairlines. There are no cards, no shadows at rest, and no decorative imagery. Light and dark themes are equal citizens; the dark theme swaps the grayscale and lifts the blue, nothing else changes.

The world deliberately refuses the editorial costume (italic serif display, uppercase tracked mono labels, numbered hairline section heads) and the dark-neon AI hero.

**Key Characteristics:**
- One sans family (Geist) for every role; Geist Mono only for code.
- Near-white or near-black ground with one cobalt blue for links, hover and the primary action.
- Lists rendered as hairline-separated rows inside a 42rem column.
- A single wide (60rem) embedding-space stage as the only rich surface.
- Flat surfaces; depth comes from tonal grounds and 1px rules.

## Colors

A grayscale ground with a single blue voice; three extra hues exist only as data colors inside the embedding space.

### Primary
- **Cobalt Link** (accent / accent-dark): links on hover, the active nav underline, the solid contact button, focus outlines, query-field focus ring, text selection tint, and the agents cluster in the space. Dark theme lifts it to a periwinkle so it reads on near-black.

### Tertiary
- **Signal Teal** (signal / signal-dark): the ML cluster swatch and points in the embedding space. Data color only.
- **Field Olive** (leaf / leaf-dark): the full-stack cluster swatch and points. Data color only.

### Neutral
- **Paper** (paper / paper-dark): the page ground, the nav's translucent backdrop, the query field fill.
- **Ink** (ink / ink-dark): all primary text, headings, row titles, and the RAG cluster swatch.
- **Muted Graphite** (muted / muted-dark): secondary text: role line, descriptions, dates, metric labels, nav links at rest, captions, legend.
- **Hairline** (rule / rule-dark): every 1px divider: row lists, nav on scroll, footer top, stage border, legend strip, field border.
- **Stage Ground** (canvas / canvas-dark): the embedding-space stage only, one tonal step off the paper.
- **Ink tints** (ink at 2%, 5%, 10%, 35% via color-mix): 5% for chip and ghost-hover fills, 10% for active chips, 35% for underline color, bullet markers and scrollbar thumb.

### Named Rules
**The One Blue Rule.** Blue is the only interface color. It marks interaction (links, hover, focus, the primary action) and never decorates a surface or heading.

**The Data Palette Rule.** Teal and olive belong to the embedding-space clusters, their legend swatches and result dots. They never appear as UI color outside that context.

## Typography

**Display Font:** Geist (with ui-sans-serif, Segoe UI, sans-serif)
**Body Font:** Geist (same family)
**Label/Mono Font:** Geist Mono (with ui-monospace, Cascadia Code, Consolas), code only

**Character:** One neutral grotesk carries every role, differentiated only by size and weight (400, 500, 600), with tight negative tracking on headings. Stylistic sets ss01 and cv11 are on for the whole body.

### Hierarchy
- **Display** (600, clamp(2rem, 5vw, 2.75rem), 1.05, -0.03em): the name on the home page and page titles on work index and case studies. One per page.
- **Title** (600, 1.25rem, 1.2, -0.015em): section headings (Work, Experience, Blog, Contact, the space block title). Plain words, no prefix.
- **Lead** (400, 1.0625rem, 1.7): bio paragraphs, page leads, case-study story, capped at 68ch.
- **Body** (400, 1rem, 1.65): default text.
- **Row name** (500, 1rem): project names, job roles, metric values.
- **Small** (400, 0.9375rem, 1.6): descriptions, captions, nav links, buttons, experience bullets.
- **Label** (400, 0.8125rem): metric labels, legend, chips, similarity scores. Sentence case.

### Named Rules
**The Tabular Sans Rule.** Numbers and dates (years, date ranges, post dates, metrics, scores, counts) stay in the sans with tabular figures and -0.01em tracking. Mono is reserved for code.

**The Sentence Case Rule.** No uppercase, no letter-spaced labels, no kickers above headings. Hierarchy is size and weight alone.

## Layout

A centered single column (42rem plus gutters) holds bio, work, experience, writing and contact. The embedding-space block and the nav bar use the wide measure (60rem plus gutters), so the space visibly breaks out of the column. Gutters are clamp(1.25rem, 4vw, 2rem); sections are separated by clamp(3.5rem, 8vw, 5.5rem) with no dividers between them. The home page starts clamp(2.5rem, 7vw, 4.5rem) below the nav.

Rows use 0.85rem to 1.1rem vertical padding and a two-sided grid: content left, number or date right-aligned on the baseline. Under the stage, a two-column grid (1fr / 1.25fr, 2.5rem gap) pairs the block title and caption with the query console. At 760px the nav collapses to a full-screen panel and the space block stacks; at 560px project rows stack and the metric moves under the name.

## Elevation & Depth

Flat by default. Depth is conveyed only by tonal grounds (paper versus the stage's canvas tone) and 1px hairlines. The sticky nav uses a 92% paper fill with a 10px backdrop blur, and gains its hairline only once the page scrolls.

### Shadow Vocabulary
- **Focus ring** (`box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent)`): the query field while focused. This is a state halo, not elevation.

### Named Rules
**The No-Lift Rule.** Nothing casts a shadow at rest or on hover. If a surface needs separation, give it a hairline or a tonal step.

## Shapes

Small, quiet radii: 8px on interactive controls (buttons, query field), 10px on framed media (the space stage, case-study screenshots), full pills only for chips and stack tags, 6px for the skip link. Dots are 7px circles. Borders are always 1px. Horizontal rules span the row's full width with no inset.

## Components

### Buttons
Compact, confident, low-chrome.
- **Shape:** gently rounded (8px), 1px border, 500 weight at 0.9375rem, icon plus label with 0.5rem gap.
- **Solid:** cobalt fill with on-accent text; used once per context for the email contact action. Hover mixes 14% ink into the blue.
- **Outline:** hairline border, ink text; hover darkens the border to ink and adds a 5% ink fill.
- **Ghost:** muted text with no border (LinkedIn, GitHub, theme and language toggles); hover adds a 5% ink fill and ink text.
- **States:** active scales to 0.98; focus shows a 2px cobalt outline at 2px offset; disabled drops to 40% opacity.

### Chips
- **Style:** 5% ink fill, no border, pill radius, label size, muted text.
- **State:** hover and active go to a 10% ink fill with ink text. Used as query suggestions; stack tags on case studies use the same fill.

### Inputs / Fields
- **Style:** the query field: paper fill, hairline border, 8px radius, a muted search icon at left and a tabular result count at right.
- **Focus:** border turns cobalt and a 3px 18% cobalt halo appears; the input itself shows no outline.

### Navigation
- **Style:** sticky, 3.75rem tall, wide measure; brand name at 600 left, links at 0.9375rem in muted right, then a 1px separator and the language and theme toggles.
- **States:** hover and active turn ink and draw a 1px cobalt underline that scales in from the left.
- **Mobile:** below 760px a full-screen paper panel lists links at 1.5rem/500 as hairline rows.

### Row Lists
The core content pattern for work, experience, writing, query results and case-study facts. A top hairline, then each item with a bottom hairline. Hovering a project or post row turns its name cobalt; project rows also reveal a small arrow sliding in from the left. Hovering or focusing a project row focuses its cluster in the embedding space.

### Embedding Space (signature)
A 60rem wide stage, clamp(20rem, 50vw, 34rem) tall, on the canvas tone with a hairline border and 10px radius. The point cloud renders in the four cluster colors; the camera fits the cloud's on-screen extent and eases toward a cluster's centroid when one is focused, and the cloud can be dragged to rotate. A static fallback cross-fades out (900ms) once the live canvas is ready. The cluster legend sits in its own strip under a hairline at label size, with 7px swatches; the active cluster's label turns ink.

## Do's and Don'ts

### Do:
- **Do** keep every content section inside the 42rem column and reserve the 60rem measure for the nav and the embedding space.
- **Do** separate list items with single 1px hairlines in the rule color, and separate sections with whitespace only.
- **Do** set numbers and dates in the sans with tabular figures.
- **Do** use cobalt only for interaction: link hover, active nav, focus, and the one solid contact button.
- **Do** keep transitions short and eased (160ms for color, 280ms for underlines and theme) on the shared ease-out curve.
- **Do** design both themes together; every surface uses the theme variables, never fixed hex values.

### Don't:
- **Don't** use uppercase tracked labels, eyebrows or kickers above headings, or numbered section heads.
- **Don't** use a serif or italic display face; headings are the same sans at weight 600.
- **Don't** wrap content in cards or add shadows at rest or on hover.
- **Don't** use mono for numbers, dates or labels; mono is for code.
- **Don't** use teal or olive outside the embedding space's cluster encoding.
- **Don't** add neon glows, gradients or dark-hero effects around the space.
