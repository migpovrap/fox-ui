# `@miguelraposo/fox-ui`

Standalone, domain-agnostic React 19 UI component library built with **pure CSS Modules** and **CSS custom properties** wrapped in `@layer ui` (zero Tailwind).

## Features

- **React 19 & RSC-Safe**: Pure presentational primitives (`Heading`, `Text`, `Stack`, `Container`, `Card`, `Badge`, `Avatar`, `Divider`, `Field`, `ProfileCard`, `DetailCard`, `ColourfulText`, `ColourSwatch`, `Timeline`, `Table`, `OverlayCard`, `FeatureCard`, `BentoGrid.Item`) emit zero `"use client"` directives.
- **Automatic CSS & `@layer ui`**: Each component imports its own compiled CSS Module wrapped in `@layer ui`, so unlayered `:root` overrides in your `globals.css` always win regardless of import order. Optional `@miguelraposo/fox-ui/styles.css` and `@miguelraposo/fox-ui/tokens.css` entrypoints are also provided.
- **Strict Compile-Time i18n**: Interactive components require explicit label props and `date-fns` `Locale` objects — TypeScript catches missing translations at compile time.
- **Declarative `DataTable`**: Controlled `DataTable<T>` with declarative column filters (`multi-select`, `cascade`, `date-range`), automatic desktop popovers, mobile `TableFiltersDrawer`, `TableToolbar`, row selection, sorting, and declarative `rowActions` driving both dropdown and context menus.

## Installation

```bash
pnpm add @miguelraposo/fox-ui
```

Peer dependencies: `react >= 19.0.0` and `react-dom >= 19.0.0`.

## Quick Start

```tsx
import { Button, Badge, Stack } from "@miguelraposo/fox-ui";

export function Example() {
  return (
    <Stack direction="row" gap="sm" align="center">
      <Button variant="solid" color="primary">
        Continue
      </Button>
      <Badge variant="info">v1.0.0</Badge>
    </Stack>
  );
}
```

## Theming

Override any `--ui-*` token in your own unlayered stylesheet:

```css
:root {
  --ui-primary: #7c3aed;
  --ui-primary-hover: #6d28d9;
  --ui-secondary: #1e1b4b;
  --ui-font: "Inter", system-ui, sans-serif;
}
```

## Development

```bash
pnpm dev              # Start interactive playground & docs
pnpm lint             # Run ESLint
pnpm format:check     # Check Prettier formatting
pnpm type:check       # Run TypeScript typecheck
pnpm build            # Build ESM library + .d.ts + CSS
pnpm publint          # Verify package.json exports
pnpm build:playground # Build static playground
```

## License

MIT © [Miguel Raposo](LICENSE)
