# Changelog

All notable changes to `@miguelraposo/fox-ui` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-05

### Added
- Standalone `@miguelraposo/fox-ui` package with RSC-safe `preserveModules` ESM build, `.d.ts` declarations, automatic per-component CSS imports, and `@layer ui` cascade wrapping.
- Cobalt & navy `--ui-*` token palette with bundled `@fontsource-variable/plus-jakarta-sans` typography and `--ui-z-*` scale.
- Declarative controlled `DataTable<T>` with column filter orchestration (`multi-select`, `cascade`, `date-range`), `TableToolbar`, `TableFiltersDrawer`, and `DataTableRowAction<T>[]`.
- Upgraded playground with Getting Started, Theming & Tokens docs, `PropsTable`, and collapsible code snippets.
- GitHub Actions CI (`lint`, `format:check`, `type:check`, `build`, `publint`, `build:playground`), Dependabot, and Release Please automated npm publishing with provenance.

### Changed
- Standardized British English colour naming (`ColourPicker`, `ColourSwatch`, `ColourfulText`) and semantic `Badge` variants.
- Generalized `MemberCard` into domain-agnostic `ProfileCard`.
- Decoupled `InputDialog` via `renderControl` slot and removed `InputDateDialog`.
- Enforced compile-time explicit `labels` and `date-fns` `Locale` props across interactive components.
