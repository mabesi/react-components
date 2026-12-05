---
name: React Components — Examples Portal
description: A technical editorial portal for a 22-component React library.
colors:
  paper: "#EEF2F7"
  paper-2: "#E5EBF3"
  ink: "#0A1522"
  navy: "#0B1D33"
  navy-2: "#102943"
  signal-orange: "#FF5A2C"
  orange-ink: "#B83212"
  muted: "#596B80"
  line: "#D2DCE8"
  line-dark: "#1E3A57"
typography:
  display:
    fontFamily: "Sora, Inter, sans-serif"
    fontSize: "clamp(3rem, 5.6vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.05em"
  body:
    fontFamily: "IBM Plex Sans, -apple-system, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  sm: "5px"
  md: "8px"
  lg: "10px"
  xl: "14px"
spacing:
  shell: "1180px"
  section: "82px"
  card: "24px"
  gap: "16px"
components:
  site-button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "46px"
  site-button-orange:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "46px"
  site-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "999px"
    padding: "6px 9px"
  site-card:
    backgroundColor: "#F7FAFD"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: React Components — Examples Portal

## Overview

**Creative North Star: "The Component Workshop"**

The portal is a working bench, not a brochure. Components are shown doing their job: a live composition in the first viewport, a laboratory where the index changes the specimen, and example pages where every demo sits in a stage with its real code beside it. The structure follows a project portal: masthead, hero, proof, editorial sections, gallery, themes, languages, accessibility, installation, close.

The visual world is technical editorial: cool paper, ink navy, hairline rules, a single signal orange used as a marker. A component-joint logo mark carries the identity — a solid part seated in an orange socket — while Sora, IBM Plex Sans and JetBrains Mono carry the voice. There is no gradient, no glow, no decorative grid field, no emoji and no app-icon tile. The previous hexagon logo and mint/lavender gradient are retired.

**Key Characteristics:**
- A live component composition in the first viewport, with the install command and proof strip.
- A component laboratory where selecting an index item swaps the live specimen and code snippet.
- Component pages that read as example sheets, not wiki pages: hero, demo stage, code, previous/next.
- A component-joint logo mark, a solid part seated in an orange socket.
- One orange accent, used sparingly, against cool neutrals and deep navy.

## Colors

Cool paper and ink navy carry the page; signal orange marks the one thing the reader should act on or notice.

### Primary
- **Signal Orange** (`#FF5A2C`): the marker. Hero underline, active nav underline, the logo's orange socket, the primary CTA on dark surfaces, and small state dots. It never fills a reading region.
- **Orange Ink** (`#B83212`): the readable text version of the signal for links, labels and active categories on paper.

### Neutral
- **Cool Paper** (`#EEF2F7`): page ground.
- **Paper 2** (`#E5EBF3`): alternating sections and stage surfaces.
- **Ink** (`#0A1522`): running text, headings and solid site buttons.
- **Navy** (`#0B1D33`): dark sections, footer and the hero panel.
- **Muted Steel** (`#596B80`): secondary text, metadata and labels.
- **Hairline** (`#D2DCE8`): borders and dividers on paper; `#1E3A57` on navy.

**The Ten Percent Rule.** Signal orange occupies no more than roughly a tenth of any viewport. Its rarity is what makes it a signal.

## Typography

**Display Font:** Sora (with Inter fallback)
**Body Font:** IBM Plex Sans (with system sans fallback)
**Label/Mono Font:** JetBrains Mono

**Character:** Sora is geometric and confident at poster scale; IBM Plex Sans keeps long documentation passages human and technical; JetBrains Mono makes props, versions and code read as instruments.

### Hierarchy
- **Display** (700, `clamp(3rem, 5.6vw, 5rem)`, 0.98): the home headline only.
- **Headline** (600, `clamp(2rem, 3.4vw, 2.85rem)`, 1.1): section titles.
- **Title** (600, 1.55rem, 1.25): component section titles and lab specimen names.
- **Body** (400, 16.5px, 1.65): running text, maximum 65–75ch.
- **Label** (500, 9–10px, 0.12em, uppercase): categories, metadata, nav status and code bars.

**The Two-Voice Rule.** Display type is for the frame and section openers; the reading column and component demos use the body face. Code and specs use mono, never the running text.

## Layout

A 1180px shell with 32px gutters centers the portal. The home hero is a two-column grid (1.04fr / 0.96fr, 56px gap): copy and actions on the left, a dark composition panel on the right. Sections use an 82px vertical rhythm, with section headers capped at 760px and ledes at 62ch.

The proof strip is four equal cells separated by hairlines. The component laboratory is a 286px index beside a flexible stage. The component index uses a three-column card grid; component pages use a full-width reading sheet capped at the shell. Breakpoints: 1080px (tighter grids), 900px (nav collapses, hero stacks), 680px (single-column cards, horizontal lab index, stacked pager).

**The Frame-and-Column Rule.** The world owns the masthead, rails, ground, stage and code treatment. The reading column stays calm: one measure, one body face, no competing decoration behind the text.

## Elevation & Depth

The system is flat by default. Depth comes from tonal surfaces and 1px rules, not from stacked shadows. The hero panel and dark code cards are the only lifted objects, with an offset and a soft blur (`0 26px 60px rgba(10, 21, 34, 0.18)`). Shadows never glow and never carry color as decoration.

**The Flat-by-Default Rule.** If a surface does not need to float above another, it gets a border or a tint, not a shadow.

## Shapes

Edges are precise: 5px for controls, 8px for buttons and cards, 10px for stages and panels, 14px for the hero panel. Borders are 1px hairlines. Chips and filters are pills; everything else is a soft rectangle. There are no one-sided accent bars, no hard offset shadows, no clipped polygons and no decorative geometric masks.

## Components

### Logo Mark
A component-joint mark: a paper block with a dovetail tab seated into an orange block with the matching socket, separated by a thin gap. It reads as two parts fitting together, not as a letter or an app-icon tile. The navy-tile version sits in the topbar at 42px; the transparent paper-and-orange version sits in the footer at 48px and in the banner. The mark is the logo; the product name lives in the page title, the hero and the accessible name, not in a typographic lockup.

### Topbar
Sticky, solid paper, 78px tall, 1px bottom rule. Navigation is 13.5px; the active item gets a 2px orange underline. The language switcher is a bordered pill of PT/EN/ES buttons. GitHub is a text link with a drawn icon; npm is a small mono chip. Below 900px the nav becomes a full-width dropdown under the bar.

### Buttons
- **Primary:** ink navy fill, paper text, 8px radius, 46px height.
- **Orange:** signal fill with navy text, reserved for the final CTA on dark.
- **Ghost:** transparent with a 1px steel border on paper.
- **Ghost dark:** transparent with a dark hairline on navy.
Site buttons are custom to the portal; the library's own `Button` appears inside demos and keeps its theme.

### Component Laboratory
A bordered split panel. The index lists specimen names and categories as buttons with `aria-pressed`; the stage shows the selected live component on a dotted paper surface, its description, the category and the full example link. The code snippet sits in a dark mono strip under the stage. Selection swaps the stage with a short 200ms rise.

### Theme Cards
Four pressable cards, one per library theme, each showing the theme's primary, secondary, success, warning and error colors as a five-chip strip. The selected card gets an ink border and a 1px inset. The live theme lab below uses the portal's current theme and a switchable set of library components.

### Component Cards
Used only in the full index. White surface, 1px border, 8px radius, 16px padding. Name in Sora, description in Plex, and a mono "Abrir exemplo completo →" at the bottom. Category is carried by the group heading, not repeated on every card.

### Code Block
Deep ink ground (`#081421`), 1px dark border, a mono bar with language and copy action. Syntax colors: blue keywords, mint strings, warm functions, steel comments. Long listings scroll inside a 420px window. The code block is the only place where the mono face leads.

### Component Page
A breadcrumb (Início / Componentes / Nome), the component name at display scale, a one-sentence lede and meta chips (category, themes, i18n, WCAG 2.1). A documentation link sits at the right. The body keeps the legacy demo sections, restyled as sheets: a title and description, a white demo stage, a dark code block. A two-cell pager closes the page.

## Do's and Don'ts

### Do:
- **Do** show a real library component within the first viewport.
- **Do** keep the orange marker rare: one underline, one dot, one CTA.
- **Do** use hairlines, tonal surfaces and generous section rhythm instead of shadows.
- **Do** keep the reading column at 65–75ch in IBM Plex Sans.
- **Do** use Sora for the frame and IBM Plex Sans for the text.
- **Do** label code with the real language and keep copy actions visible.

### Don't:
- **Don't** use gradients, glow, glass, decorative grid fields or emoji as iconography.
- **Don't** repeat a category label on every card inside a grouped index.
- **Don't** put a kicker or eyebrow above a heading.
- **Don't** use one-sided accent bars, hard offset shadows or nested cards.
- **Don't** replace the library's theme tokens or restyle the components inside `src/`.
- **Don't** use a sidebar-docs shell for the portal; the component lab and the index are the wayfinding.
