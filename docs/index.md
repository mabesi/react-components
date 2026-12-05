<p align="center">
  <img src="../banner.png" alt="Mabesi React Components" width="100%" />
</p>

<h1 align="center">Mabesi React Components</h1>

<p align="center">
  A modern, TypeScript-based React component library built for flexibility, accessibility and ease of use.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#component-index">Components</a> ·
  <a href="#theming">Themes</a> ·
  <a href="#internationalization">i18n</a> ·
  <a href="#accessibility">Accessibility</a> ·
  <a href="https://mabesi.github.io/react-components/">Live examples</a>
</p>

## Overview

This is the documentation home for `@mabesi/react-components`. Every component has a dedicated page with usage examples, a props table and notes on behavior. The component pages follow a consistent structure so you can jump between components without relearning the layout.

| | |
|---|---|
| **Components** | 22 ready to use |
| **Themes** | 4 pre-built, switchable at runtime |
| **Languages** | English and Portuguese (Brazil) |
| **TypeScript** | Full types and IntelliSense |
| **Accessibility** | WAI-ARIA patterns, keyboard support and focus management |

## Quick start

### Requirements

- React `>=18.0.0`
- React DOM `>=18.0.0`
- Node `>=18` for local development

### Installation

```bash
npm install @mabesi/react-components
```

### Basic setup

Wrap your application once with `ThemeProvider` and `I18nProvider`. Both are optional, but they unlock theming and translated strings for every component.

```tsx
import { ThemeProvider, I18nProvider } from '@mabesi/react-components';
import '@mabesi/react-components/styles.css';

function App() {
  return (
    <ThemeProvider defaultTheme="modern">
      <I18nProvider defaultLocale="en">
        {/* Your application */}
      </I18nProvider>
    </ThemeProvider>
  );
}
```

### Your first component

```tsx
import { Button } from '@mabesi/react-components';

function SaveAction() {
  return (
    <>
      <Button variant="primary">Save changes</Button>
      <Button variant="outline">Cancel</Button>
    </>
  );
}
```

## Component index

### Actions and forms

| Component | What it is | Key features |
|:---|:---|:---|
| **[Button](./BUTTON.md)** | The core interaction element. | 9 variants, 3 sizes, loading state, start and end icons |
| **[Checkbox](./CHECKBOX.md)** | Boolean selection control. | Indeterminate state, error states, custom SVG, keyboard accessible |
| **[DynamicForm](./DYNAMICFORM.md)** | Forms generated from a JSON configuration. | 30+ field presets, auto-translation, sync and async validation, conditional logic |
| **[Input](./INPUT.md)** | Enhanced text field for data entry. | Validation states, leading and trailing icons, helper text, accessible labels |
| **[Select](./SELECT.md)** | Customizable dropdown for choosing options. | Single and multiple selection, searchable, custom option rendering, form integration |
| **[Switch](./SWITCH.md)** | Toggle for binary states. | Controlled and uncontrolled modes, icons and labels, 3 sizes, disabled state |

### Layout and content

| Component | What it is | Key features |
|:---|:---|:---|
| **[Accordion](./ACCORDION.md)** | Expandable sections for organizing dense content. | Allow multiple open, default expanded state, smooth animation, WAI-ARIA |
| **[Card](./CARD.md)** | Flexible container for related information. | Header, body, footer and image subcomponents, 3 variants, interactive states |
| **[Section](./SECTION.md)** | Container for grouping content under a heading. | Collapsible support, custom titles, default expanded state |
| **[Tabs](./TABS.md)** | Content organized into switchable sections. | 4 visual variants, controlled and uncontrolled modes, keyboard navigation, disabled states |

### Data display

| Component | What it is | Key features |
|:---|:---|:---|
| **[Avatar](./AVATAR.md)** | Visual representation of a user or entity. | Image, initials or icon fallback, status indicators, multiple sizes and shapes |
| **[Badge](./BADGE.md)** | Small status indicator for numbers or labels. | Semantic color variants, pill and rounded shapes, counter visualization, outlined mode |
| **[DataTable](./DATATABLE.md)** | Table for displaying and interacting with data. | Sortable columns, pagination, row selection, responsive card view on mobile |
| **[ProgressBar](./PROGRESSBAR.md)** | Visual indicator of operation progress. | Deterministic and indeterminate modes, labels, striped and animated variants, custom colors |
| **[Skeleton](./SKELETON.md)** | Placeholder shown while content loads. | Text, circular and rectangular variants, pulse and wave animations, theme aware |
| **[Spinner](./SPINNER.md)** | Lightweight loading indicator. | Multiple sizes, color variants, minimal footprint |
| **[Tooltip](./TOOLTIP.md)** | Contextual information on hover or focus. | 4 positions, custom delays, rich content, keyboard accessible |

### Feedback and overlays

| Component | What it is | Key features |
|:---|:---|:---|
| **[Alert](./ALERT.md)** | Feedback message for actions and system states. | 4 semantic variants, dismissible, custom icons, optional title |
| **[Drawer](./DRAWER.md)** | Side panel for navigation or secondary actions. | Left, right, top and bottom placement, backdrop options, smooth transitions, focus management |
| **[Modal](./MODAL.md)** | Accessible dialog for focused tasks. | 4 sizes, focus trapping, portal rendering, close on Escape |
| **[Toast](./TOAST.md)** | Brief, non-blocking notification. | Auto-dismiss with configurable duration, `useToast` hook, 4 variants, positioning options |

### Navigation

| Component | What it is | Key features |
|:---|:---|:---|
| **[Breadcrumb](./BREADCRUMB.md)** | Current page location within a hierarchy. | Custom separators, truncation support, clickable items, accessible navigation |

## Theming

Four themes ship with the library. Switch them at runtime through `useTheme`; all components read the active theme from the provider.

```tsx
import { ThemeProvider, useTheme } from '@mabesi/react-components';

function ThemeSwitcher() {
  const { themeName, setTheme } = useTheme();

  return (
    <select value={themeName} onChange={(event) => setTheme(event.target.value)}>
      <option value="default">Default</option>
      <option value="minimal">Minimal</option>
      <option value="modern">Modern</option>
      <option value="compact">Compact</option>
    </select>
  );
}
```

| Theme | Character |
|:---|:---|
| `default` | Bootstrap-inspired styling |
| `minimal` | Clean design without shadows |
| `modern` | Rounded corners and vibrant colors |
| `compact` | Dense layout with reduced spacing |

## Internationalization

Components read translations through `I18nProvider` and the `useI18n` hook. English and Portuguese (Brazil) are included.

```tsx
import { I18nProvider, useI18n } from '@mabesi/react-components';

function LocaleSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <button onClick={() => setLocale(locale === 'en' ? 'pt-BR' : 'en')}>
      {locale === 'en' ? 'Mudar para português' : 'Switch to English'}
    </button>
  );
}
```

`DynamicForm` also translates its own field labels and validation messages automatically, so a form definition can be reused across locales.

## Accessibility

Components follow WAI-ARIA patterns and are built with keyboard and screen-reader use in mind:

- Semantic roles and states are applied by the components themselves.
- Interactive components support keyboard navigation and visible focus.
- Overlays (`Modal`, `Drawer`, `Toast`) manage focus and restore it on close.
- Form controls connect labels, helper text and validation messages to the input.

Each component page documents its specific accessibility behavior. If you find a gap, please open an issue.

## Examples

Every component has a live, interactive example in the examples application:

- **Live site:** [mabesi.github.io/react-components](https://mabesi.github.io/react-components/)
- **Source:** [`examples/`](../examples/)

The examples show variants, sizes, states, theming and i18n in a real React app. They are a good starting point when you want to see a component in context rather than in isolation.

## How these docs are organized

Each component page follows the same reading order:

1. **Title and summary** — what the component is for.
2. **Import or overview** — the exact import statement, or a short overview for the larger components.
3. **Usage** — small, runnable examples grouped by behavior.
4. **Props** — a table with type, default and description.
5. **Notes** — accessibility, theming or i18n details where they matter.

If a page is missing a detail you need, check the source in [`src/components/`](../src/components/) or open an issue.

## Contributing

Found a bug or want to add a component? Issues and pull requests are welcome at [github.com/mabesi/react-components](https://github.com/mabesi/react-components).

## License

MIT © [Plinio Mabesi](https://github.com/mabesi). See [LICENSE](../LICENSE).
