---
name: Raphael Elias
description: The developer-portfolio canon executed with rigor, set on alternating full-bleed bands of white paper and near-black ink.
colors:
  paper: "#ffffff"
  ink: "#0b0b0b"
  secondary-text: "#5e5e5e"
  border: "#e4e4e4"
  ink-secondary-text: "#a1a1a1"
  ink-border: "#2a2a2a"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(3.75rem,13vw,6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-.04em"
    fontVariation: "\"wdth\" 85"
  closing:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(3rem,8vw,6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-.04em"
    fontVariation: "\"wdth\" 85"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2.25rem,4.6vw,3.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-.035em"
    fontVariation: "\"wdth\" 90"
  row-title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.25rem,2.2vw,1.625rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-.02em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-.02em"
  lead:
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(1.125rem,1.6vw,1.3125rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Onest, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: ".875rem"
    fontWeight: 500
    letterSpacing: ".04em"
    fontFeature: "\"tnum\""
    fontVariation: "\"wdth\" 80"
rounded:
  focus: "2px"
  full: "9999px"
spacing:
  gutter: "clamp(1.5rem,5vw,4rem)"
  band-block: "clamp(5rem,10vw,8rem)"
  row-gap: "1.5rem"
  list-top: "3rem"
  label-column: "8rem"
  measure: "64rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-solid-on-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-outline-on-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  link-row:
    textColor: "{colors.ink}"
    typography: "{typography.row-title}"
    padding: "22px 0"
  site-header:
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    height: "64px"
  portrait:
    rounded: "{rounded.full}"
    size: "120px"
---

# Design System: Raphael Elias

## Overview

**Creative North Star: "The Two-Ground Page"**

The page is the category standard for a developer portfolio, done with discipline: one column, little copy, links that lead somewhere else. Its single act of daring is rhythm. Full-bleed bands of white paper and near-black ink alternate from the first viewport to the last, and every element on a band inherits that band's ground, so nothing needs a second palette, a theme toggle, or a card to hold it.

Three sans-serif voices carry the hierarchy instead of color: Bricolage Grotesque for the name and titles, Onest for reading, narrow uppercase Archivo for dates, technologies, and metadata. Structure comes from hairlines between list items and a fixed label column, never from boxes, fills, or shadows. Motion is soft and sparse: the name rises into place on first load, each black band widens from a rounded sheet to full bleed as it scrolls in, and content settles with a short fade as it enters view.

Rejected outright: serif faces, cards and tiles, demos and screenshots, decorative imagery, accent colors, a light/dark switch.

**Key Characteristics:**
- Two grounds only, paper and ink, alternating in full-bleed bands.
- A band reassigns the semantic variables, so every control inverts with it.
- Three sans families with fixed, non-overlapping roles.
- Hairline link rows as the one list pattern for projects and articles.
- One opening moment (the name rise) and one scroll signature (the ink band widening); everything else is a quiet fade or a hover response.
- Fixed header that takes the ground of the band beneath it, so scrolling text never shows through.

## Colors

Pure white paper and near-black ink, nothing else; grays exist only for secondary text and hairlines.

### Neutral
- **Paper** (#ffffff): the ground of light bands (opening, Trajetória, Blog) and the text color on ink bands.
- **Ink** (#0b0b0b): the ground of dark bands (Projetos, Sobre, Contato), the text color on paper, the solid button fill on paper, and the skip link's fill.
- **Quiet Gray** (#5e5e5e): secondary text on paper: section intros, hero sentence, labels, footer.
- **Paper Hairline** (#e4e4e4): one-pixel dividers between list rows and the outline-button border on paper.
- **Ink Gray** (#a1a1a1): secondary text on ink bands.
- **Ink Hairline** (#2a2a2a): dividers and outline-button borders on ink bands.

### Named Rules
**The Two Grounds Rule.** Every surface is either paper or ink. There is no tinted panel, no muted fill, and no accent color; if something needs emphasis, it gets type weight or size, not a hue.

**The Band Inverts Everything Rule.** Components never hard-code paper or ink. They read `--background`, `--foreground`, `--secondary-text`, and `--border`, and `.band-ink` reassigns those four, so a button, row, or focus ring placed on an ink band inverts with no variant.

**The Strict Alternation Rule.** Bands alternate paper and ink in document order, opening on paper and closing on ink. A new section takes the ground its position dictates.

## Typography

**Display Font:** Bricolage Grotesque (opsz and wdth axes), sans-serif fallback. Narrowed and tightly tracked, it carries the name, section titles, and row titles.
**Body Font:** Onest, sans-serif fallback. A calm reading face for sentences and descriptions.
**Label Font:** Archivo (wdth axis) at 80% width, uppercase with tabular figures, for dates, technologies, project domains, and other metadata.

### Hierarchy
- **Display** (700, clamp(3.75rem,13vw,6rem) below 900px and clamp(6rem,9vw,8.5rem) above, line-height 0.95, -0.04em, wdth 85): the name in the opening band only, two lines on small screens and one line on wide ones.
- **Closing** (600, clamp(3rem,8vw,6rem), line-height 0.98, -0.04em, wdth 85): the contact question that closes the page.
- **Headline** (600, clamp(2.25rem,4.6vw,3.5rem), line-height 1.05, -0.035em, wdth 90): section titles.
- **Row Title** (500, clamp(1.25rem,2.2vw,1.625rem), line-height 1.3, -0.02em): project and article link rows.
- **Title** (500, 1.375rem, line-height 1.3, -0.02em): trajectory entry headings.
- **Lead** (400, clamp(1.125rem,1.6vw,1.3125rem), 44ch measure): the hero sentence, in secondary text color.
- **Body** (400, 1.0625rem, line-height 1.65; section intros at 1.125rem, 58ch measure): reading text.
- **Label** (500, 0.875rem, 0.04em, uppercase, wdth 80, tabular numbers): metadata in secondary text color.

### Named Rules
**The Sans Only Rule.** No serif or slab face appears anywhere, including quotes and numerals. Three sans families are the full set.

**The Fixed Roles Rule.** Bricolage never sets paragraphs, Onest never sets titles, Archivo never sets anything but metadata. Hierarchy comes from which face is speaking, then from size.

## Layout

A single centered column capped at 64rem, with gutters of clamp(1.5rem,5vw,4rem); the band padding computes `max(gutter, (100% - 64rem) / 2)` so the ground runs full-bleed while content holds the column. Bands take clamp(5rem,10vw,8rem) of vertical padding. The opening band fills min(88svh,52rem) and seats the name at its base.

Lists start 3rem below their intro. Trajectory entries, technology groups, and the About lead share an 8rem label column with a 1.5rem gap, so labels and text hold one left edge across sections. Link rows use a three-track grid (title, meta, 1.25rem arrow).

At 640px and below, label columns collapse to one track, link-row meta drops to a second line, the portrait shrinks to 6rem, and the header keeps only Projetos and Contato.

## Elevation & Depth

Flat. There are no shadows, blurs, or layered surfaces. Depth is replaced by ground changes between bands and by one-pixel hairlines between list items. The only stacking is the fixed header (z-index 20) and the skip link (z-index 50).

## Shapes

Square by default: bands, rows, and lists have no radius. Two shapes break that, both fully round: pill buttons (9999px) and the grayscale circular portrait. Focus rings carry a 2px radius. Borders are always 1px in the band's hairline color.

## Components

### Buttons
Pills that invert with their band.
- **Solid** (48px tall, 24px inline padding, 0.9375rem medium Onest): foreground fill with background text; on paper that is ink on white, on an ink band white on ink. Hover drops the fill to 90% opacity. Used once per band for the primary action (Entrar em contato, Enviar um email).
- **Outline** (48px tall, 20px inline padding when an icon is present): background fill, 1px hairline border; hover turns the border to full foreground. Carries the motion arrow when it opens a new tab.
- **Focus**: 2px foreground outline, 4px offset.
- **Disabled**: 50% opacity, no pointer events.

### Link Rows (signature)
The one list pattern, used for projects and articles. A top hairline on the list, a bottom hairline on each row, 1.375rem of block padding. Row title in Bricolage, meta in the label face, arrow at the end. Hover or focus draws a 1px underline under the title (6px offset) and slides the arrow out and a fresh one in from the lower left.

### Entry List
Trajectory entries: label column with the period, then a Title and a 58ch secondary paragraph, each entry divided by a top hairline.

### Technology Groups
A definition list on the same 8rem label column: group name as a label, technologies as a comma-joined 1.125rem line.

### Site Header
Fixed, 4rem tall, wordmark "Raphael Elias" in 700 Bricolage at 1.125rem (it shortens to "RE" when enlarged text leaves no room), nav links at 0.9375rem. Every link is at least 44px tall. A small script reads which band sits under the header's midline and sets `data-ground` to paper or ink, giving the header that band's solid ground and text colour. Before the script runs, it falls back to white text with `mix-blend-mode: difference`. Hover underlines at a 5px offset.

### Motion Arrow
An up-right arrow clipped in a 1em box, doubled so one exits up-right while its twin enters, 320ms on the shared ease. Static under reduced motion.

### Portrait
120px circle (96px on mobile), grayscale, seated in the label column of the About band.

## Do's and Don'ts

### Do:
- **Do** alternate full-bleed bands of paper (#ffffff) and ink (#0b0b0b), opening on paper and closing on ink.
- **Do** put a section on ink by adding `.band-ink` and let the semantic variables invert its controls.
- **Do** separate list items with 1px hairlines (#e4e4e4 on paper, #2a2a2a on ink) and nothing else.
- **Do** use Bricolage Grotesque for titles, Onest for reading, narrow uppercase Archivo for metadata.
- **Do** keep the 8rem label column and 64rem measure so every section shares one left edge.
- **Do** use the shared ease cubic-bezier(.16,1,.3,1) and Motion (`motion/react`, loaded through LazyMotion). Under reduced motion, keep fades and drop all movement and blur; ink bands render full bleed.

### Don't:
- **Don't** use any serif face.
- **Don't** add cards, tiles, tinted panels, shadows, or screenshots and demos to hold content.
- **Don't** introduce an accent color or a third ground.
- **Don't** reintroduce a theme toggle; the bands already give both grounds.
- **Don't** give supporting reveals blur, long durations, or their own choreography: 0.55s, a 12px rise, rows staggered 0.07s. Content in view at load waits for the name. Blur belongs only to the hero summary.
- **Don't** put small uppercase labels above section titles; labels belong to list metadata only.
