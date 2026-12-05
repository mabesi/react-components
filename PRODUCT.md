# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

1. **Evaluators** — React developers who arrived from npm or GitHub and need to understand what the library offers and judge its quality quickly.
2. **Practitioners** — developers already using the library who return to consult a component's behavior, props and copy-ready usage.

## Product Purpose

A showcase site for `@mabesi/react-components`, a TypeScript React library of 22 accessible, theme-aware, internationalized components. The site exists so a developer can decide to adopt the library and then find and understand a specific component fast. Success means reaching a live demo and working, copyable code within seconds, while being able to verify the theming, i18n and accessibility claims on the page itself.

## Positioning

A complete, theme-aware React component set with English and Portuguese built in, documented through a live, interactive showcase with copy-ready code — not static screenshots or API tables alone.

## Operating Context

- The showcase lives in `examples/`, a Vite + React Router SPA deployed to GitHub Pages under `/react-components/`; it runs locally on port 3000.
- Site copy is translated in `examples/src/contexts/LanguageContext.tsx` (pt, en, es), independent of the library's own i18n.
- Component pages embed live components from `@mabesi/react-components` and show their usage in code blocks.
- Component reference material already exists as Markdown in `docs/*.md`.
- Brand assets live in `examples/public/` and the repository root (`logo.png`, `logo-b.png`, `logo-t.png`, `favicon.png`).

## Capabilities and Constraints

- 22 documented components: Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, DataTable, Drawer, DynamicForm, Input, Modal, ProgressBar, Section, Select, Skeleton, Spinner, Switch, Tabs, Toast, Tooltip.
- The showcase experience may be rebuilt from scratch: navigation model, page structure, layout, copy and visual world are open.
- The component library in `src/` must not be modified. The showcase consumes it as-is; theme switching applies only to the components.
- Must stay a statically buildable SPA deployable to GitHub Pages, with Vite + React as the runtime stack.
- Portuguese, English and Spanish must remain available, and all four themes (default, minimal, modern, compact) must remain demonstrable.
- Existing deep links may be restructured, but old URLs should continue to resolve.
- No component API may be misrepresented; every example must be real and runnable.

## Brand Commitments

The Mabesi name and the component-joint logo mark — a solid part seated in an orange socket, in navy, cool paper and signal orange — are the identity. The previous hexagon logo and its mint/lavender gradient are retired.

## Evidence on Hand

- Real component documentation in `docs/*.md` (one file per component).
- Real usage claims in `README.md` (themes, i18n, accessibility, component list).
- Working live demos already implemented for every component in `examples/src/pages/`.
- Assets: the component-joint logo mark, the navy/cool-paper/orange palette, and a 2400×800 README banner (`banner.png`).
- No testimonials, benchmarks, customer logos, pricing or adoption numbers exist. Do not fabricate any.

## Product Principles

1. **Proof over description.** Show the working component before explaining it.
2. **Two doors, one structure.** Adoption and reference both reach any component within one or two steps.
3. **The site is a frame; the components are the artifact.** Interface craft must not compete with the library.
4. **Claims are demonstrable.** Themes, i18n and accessibility must be visible on the page, not asserted.
5. **Reference-grade precision.** Density, labels, code and states are part of the product's credibility.

## Accessibility & Inclusion

The library claims WCAG 2.1-compliant components. The showcase must itself meet WCAG 2.2 AA — keyboard navigation, visible focus, contrast, semantic structure — because it is the primary proof of that claim.
