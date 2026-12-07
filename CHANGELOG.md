# Changelog

## 1.0.0 (2026-12-07)

Initial public release of `@miguelraposo/fox-ui`.

### Features

- **Form Controls & Inputs**: `Button`, `Input`, `DateInput`, `HourInput`, `Textarea`, `Select`, `MultiSelect`, `SearchInput`, `Checkbox`, `Radio`, `RadioGroup`, `ToggleSwitch`, `ColourPicker`, `ColourSwatch`, `Field`, `Calendar`, and `TimePicker`.
- **Layout & Data Display**: `Container`, `Stack`, `Card`, `Divider`, `Tabs`, `Accordion`, `BentoGrid`, `Carousel`, `PageIndicator`, `Badge`, `Avatar`, `Heading`, `Text`, `ColourfulText`, `Timeline`, `ProfileCard`, `DetailCard`, and `SelectableCard`.
- **Tables**: `Table` primitives, `TableToolbar`, `TableFilterMultiSelect`, `TableFilterCascade`, `TableFilterDate`, `TableFiltersDrawer`, and controlled `DataTable` with declarative column filters, sorting, row selection, and `rowActions` menu/context-menu support.
- **Overlays & Feedback**: `Modal`, `Drawer`, `Popover`, `Tooltip`, `ConfirmDialog`, `InputDialog` (with `renderControl` slot), `DropdownMenu`, `ContextMenu`, `FloatingActionBar`, `Alert`, `Spinner`, `Skeleton`, `Progress`, and `EmptyState`.
- **Utilities & Hooks**: `cn`, `useMergedRef`, `useControllableState`, `useKeyboardShortcut`, and `useRequiredValidation`.
- **Theming & Packaging**: Pure `--ui-*` CSS custom properties wrapped in `@layer ui`, bundled `@fontsource-variable/rubik` typography, automatic per-component CSS imports (plus optional `./styles.css` and `./tokens.css`), RSC-safe `preserveModules` ESM build, and compile-time required `labels` / `Locale` props.
