---
version: 1
slug: "examples"
primary_target: "examples"
related_targets: []
---

# Examples portal

Mode: Read (with a Persuade entry on the home page). Primary target: `examples/`.

## Audience and job

React developers evaluating the library and practitioners looking up a component. The portal must let a visitor see a real component working, understand the library's scope (22 components, 4 themes, i18n, a11y), open a component page, and copy a working example without learning a new navigation model.

## Scope

- Rebuild the showcase site around the Controllex portal structure: topbar, hero with a live composition, proof strip, editorial sections, gallery/lab, themes, i18n, accessibility, installation, CTA, footer.
- Keep the component library in `src/` untouched. Theme switching changes only the library components.
- Keep the site trilingual (pt, en, es) and the existing library theme demonstration.
- Keep the static Vite build and GitHub Pages deployment (base `/react-components/`).
- Component pages share one shell; legacy page bodies are restyled, not rewritten.

## Chosen direction

Pinned by the user: the structure of `Projetos/Web/apps/controllex` as a project portal and showcase, with a palette adapted to React Components. The previous hexagon logo and its mint/lavender gradient are retired.

### Direction contract

THESIS: A component portal that proves the library in the first viewport — a live composition, a real code card and a laboratory gallery, not a documentation wiki dressed as a landing page.

OWN-WORLD: Cool paper `#EEF2F7`, ink navy `#0B1D33`, signal orange `#FF5A2C`; a component-joint logo mark; Sora for display, IBM Plex Sans for text, JetBrains Mono for code and labels. Flat surfaces, hairline rules, dark code cards, one orange marker. No gradients, glow, glass, decorative grid fields, emoji or icon tiles.

STORY: The visitor sees the library doing its job, understands its breadth and guarantees, browses components in a live lab or the full index, opens one example, copies the code, and verifies themes, i18n and accessibility on the page.

FIRST VIEWPORT: The component-joint logo mark and portal nav at the top; the headline "Componentes prontos para ir ao ar." with the orange-underlined "prontos"; the install command; runtime chips; two actions; and, on the right, a dark panel holding a light UI composition (Avatar, Badge, Input, Checkbox, ProgressBar, Buttons) over a second dark code card. A four-value proof strip closes the fold.

FORM: Pinned whole by the user's instruction — portal structure from Controllex, palette and brand adapted; seed: none (pinned) "Use como base de estrutura o site do projeto Controllex (Projetos/Web/apps/controllex), como vitrine e portal do projeto, porém adaptando a paleta de cores para algo mais adequado ao projeto React Components."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
