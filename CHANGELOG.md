# Changelog

## [1.6.0](https://github.com/migpovrap/fox-ui/compare/v1.5.1...v1.6.0) (2026-12-31)


### Features

* add Popover portalContainer, empty-action DataTable guard, and required InputDialog ([e95d529](https://github.com/migpovrap/fox-ui/commit/e95d52913cadf146f1aeb0e757a3c056cdcd94f1))


### Bug Fixes

* **tooltip:** wrap overflowing text ([bf50b26](https://github.com/migpovrap/fox-ui/commit/bf50b2645fed723fdc434860f432a40d32434930))

## [1.5.1](https://github.com/migpovrap/fox-ui/compare/v1.5.0...v1.5.1) (2026-12-25)


### Bug Fixes

* **navbar:** on mobile only icons ([f0da530](https://github.com/migpovrap/fox-ui/commit/f0da530f59ce08bdc7ecd05b7a862ab39c2d82ef))

## [1.5.0](https://github.com/migpovrap/fox-ui/compare/v1.4.1...v1.5.0) (2026-12-25)


### Features

* accordion hover on mobile disable ([98c71a1](https://github.com/migpovrap/fox-ui/commit/98c71a1bec23964a3deb48ee422429dc309d402d))
* **dev:** new repo strcut for dev tools and configs ([4998c7a](https://github.com/migpovrap/fox-ui/commit/4998c7a342f6998e5eb7505a07c3b5b5c1d59a7b))


### Bug Fixes

* **docs:** home page overflow ([b4b8a9c](https://github.com/migpovrap/fox-ui/commit/b4b8a9c1bf0390e4d59b811e4ee464c406fbbfe8))

## [1.4.1](https://github.com/migpovrap/fox-ui/compare/v1.4.0...v1.4.1) (2026-12-23)


### Bug Fixes

* prod run on release please commit ([3122df6](https://github.com/migpovrap/fox-ui/commit/3122df63079039f27e9d0085a31d77bf31757d4c))

## [1.4.0](https://github.com/migpovrap/fox-ui/compare/v1.3.1...v1.4.0) (2026-12-23)


### Features

* cloudflare pages deploy ([b2c906b](https://github.com/migpovrap/fox-ui/commit/b2c906bc189babc61f1bb02a5c5d2574f32331dc))
* release pls preview and prod docs deploy with cf workers ([c7cac68](https://github.com/migpovrap/fox-ui/commit/c7cac6821a6092a7c4df3cd302529ad549203151))


### Bug Fixes

* allow wrangler build on pnpm ([ffce5d0](https://github.com/migpovrap/fox-ui/commit/ffce5d07512d1e16f3fb13cb928479c6529fa1e0))
* wrangler build ([5667ba3](https://github.com/migpovrap/fox-ui/commit/5667ba337b7ee325673fa78a3dd0564a304e4b6d))
* wrangler config for static workers deployment ([0153f84](https://github.com/migpovrap/fox-ui/commit/0153f84edae6bdaaacc04b67d9f1c6558401c178))
* wrangler jsonc format ([82fa267](https://github.com/migpovrap/fox-ui/commit/82fa267bdb2280367cb73cffabafdb96c37c8ab6))

## [1.3.1](https://github.com/migpovrap/fox-ui/compare/v1.3.0...v1.3.1) (2026-12-23)


### Bug Fixes

* dependabot group prs ([4fedbfb](https://github.com/migpovrap/fox-ui/commit/4fedbfb9cbeff585a569693b2d09be74d3b92702))

## [1.3.0](https://github.com/migpovrap/fox-ui/compare/v1.2.0...v1.3.0) (2026-12-23)


### Features

* custom thin and no background scrollbar ([375db47](https://github.com/migpovrap/fox-ui/commit/375db472cdd8975e4122f989d20d56130d2e72c8))
* **docs:** migrate playground to Next.js + Fumadocs static docs ([36c81c6](https://github.com/migpovrap/fox-ui/commit/36c81c69009b05f99fdf243ff14935a4612bd7f0))
* new copy and scroll buttons ([640139d](https://github.com/migpovrap/fox-ui/commit/640139d321ea6a8cc502073a29f09c7f8296418e))


### Bug Fixes

* custom icon on button and unstyled popover ([6eac023](https://github.com/migpovrap/fox-ui/commit/6eac023eec1c419068daefd6c9d3827d018681d3))

## [1.2.0](https://github.com/migpovrap/fox-ui/compare/v1.1.0...v1.2.0) (2026-12-15)


### Features

* **calendar:** add props documentation and locale/week-start controls to demo ([0b40e26](https://github.com/migpovrap/fox-ui/commit/0b40e26211ba10e02e7c646f34bc25dee54dc116))
* new data visulization primitives(BarChart, Heatmap, StatsCard, SegmentedBar) ([1167b21](https://github.com/migpovrap/fox-ui/commit/1167b21f186b46259dd961304ff0a8af31f1988d))


### Bug Fixes

* **calendar:** derive week start day from locale when not specified ([97376cd](https://github.com/migpovrap/fox-ui/commit/97376cda6dbd3395501eafc23ca4ab3b40a19a92))

## [1.1.0](https://github.com/migpovrap/fox-ui/compare/v1.0.0...v1.1.0) (2026-12-12)


### Features

* add drum scroll hook ([f811ffd](https://github.com/migpovrap/fox-ui/commit/f811ffd6596c7c6e479cdcc9d6b360ebf8cc079a))
* add husky and refactor cleanup of components ([5054dce](https://github.com/migpovrap/fox-ui/commit/5054dce0f198467fd1f1da8b402c836745481ba0))
* new hook for hydration and media query ([b4e7a9f](https://github.com/migpovrap/fox-ui/commit/b4e7a9f194db853872afd91cbcfd4d0fbdf54bd0))
* new wheel picker component ([bc9c9db](https://github.com/migpovrap/fox-ui/commit/bc9c9dbf7434096f8e984c13576a6d991c212a34))


### Bug Fixes

* **ssr:** hydration shared hook so client DOM only elements do no try rendering on server ([f93485e](https://github.com/migpovrap/fox-ui/commit/f93485e3d228f8fa5469f603f44ff0f0fb71e17f))
* update components to use new central hooks ([ea35b43](https://github.com/migpovrap/fox-ui/commit/ea35b43b5b8d4b991fc72a9c8baa2913721a151c))

## 1.0.0 (2026-12-07)


### Features

* **alert:** add Alert notifications ([0f3a102](https://github.com/migpovrap/fox-ui/commit/0f3a1020156bd3a3df323013223a2aa729126c43))
* **brand:** apply Fox orange palette and fox logo icon ([4350db2](https://github.com/migpovrap/fox-ui/commit/4350db2f82c12ebb4d01b649be85f17870f6a1ad))
* **playground:** upgrade playground with Getting Started, Theming docs, PropsTable, and code snippets ([e72282f](https://github.com/migpovrap/fox-ui/commit/e72282f89e2b4023f6ba83f0034f9c933570f5b4))
* **table:** clean table primitives, mobile card selection layout, and declarative controlled DataTable ([e579785](https://github.com/migpovrap/fox-ui/commit/e57978534ef08703dfd6eaf21daa4d71bb6ed22a))
* **tabs:** refine Tabs layout and styling ([52f598b](https://github.com/migpovrap/fox-ui/commit/52f598b8d4d8779b1fcbd97c345648a225ac9f07))
* **tokens:** switch to pure --ui-* cobalt/navy tokens, [@layer](https://github.com/layer) ui, and Plus Jakarta Sans Variable typography ([c13fedd](https://github.com/migpovrap/fox-ui/commit/c13feddc0a937ce1596df5f779b2a13aca8013c2))
* **ui:** add datatable filters and fix modal closing ([87a592a](https://github.com/migpovrap/fox-ui/commit/87a592ae7836be26f0e752880e2794b0e1589031))
* **ui:** add demo playground for required fields and fix demo card ([a15c558](https://github.com/migpovrap/fox-ui/commit/a15c5587e57b59a7a80cffe3b1889853b0ed7601))
* **ui:** add error to spinner ([ea98ecd](https://github.com/migpovrap/fox-ui/commit/ea98ecd9b191bade85e4c9675b1d44850bd748e8))
* **ui:** add header actions slot to Modal and tabular-nums to Badge ([185cb18](https://github.com/migpovrap/fox-ui/commit/185cb182d9d5863f23c69211bc35312a7971e7cf))
* **ui:** allow usage of Next/Image or other ReactNodes objects ([bfaa457](https://github.com/migpovrap/fox-ui/commit/bfaa45797a0cfda5a878e9c3986a0774a51cf8f4))
* **ui:** carousel whit no dependencies and simpler logic ([32719e4](https://github.com/migpovrap/fox-ui/commit/32719e4dddfc869cca8b96b5e3893317f6319625))
* **ui:** clean bento grid with reveal and swap modes animation to ([0ee7f7e](https://github.com/migpovrap/fox-ui/commit/0ee7f7ea19065f7460c2502038d5c8f45464075e))
* **ui:** custom scrollbar for overlay, modals and popup mobile cards ([3045cd4](https://github.com/migpovrap/fox-ui/commit/3045cd4cc6111440642081a96076f0b26f9e6e7b))
* **ui:** data table row actions menu, popover close guard, tab disable ([17c44c9](https://github.com/migpovrap/fox-ui/commit/17c44c9e5f32121103744225dd72c23321234090))
* **ui:** data table with checkmark also shows 3dot menu on touchscreen ([8ccf149](https://github.com/migpovrap/fox-ui/commit/8ccf149b467761e257e945f90b3dcc7642ddbf50))
* **ui:** initial React 19 UI component library ([969ade5](https://github.com/migpovrap/fox-ui/commit/969ade5a9fd8764f8f062f739ec1a98deb3374cf))
* **ui:** new TableToolbar and clean primitives for table construction ([2e3a735](https://github.com/migpovrap/fox-ui/commit/2e3a7350a2d2062889dead14ebf2a659a2fbc86b))
* **ui:** new timepicker drum wheel and small fixes on alert and cards ([d53ab99](https://github.com/migpovrap/fox-ui/commit/d53ab99b91de26ac55f939fb96f79df1d3b19e67))
* **ui:** progress bar, floating action bar and selectedble card and ([ef075c8](https://github.com/migpovrap/fox-ui/commit/ef075c8f1b815467cb9ea47eb27680feef98a66a))
* **ui:** refactor all components and clean up ([91b0beb](https://github.com/migpovrap/fox-ui/commit/91b0bebf2c0f0a3b3f47f7a172327fb77a507292))
* **ui:** required indicator and validation on chanhe with error msg and ([77662de](https://github.com/migpovrap/fox-ui/commit/77662de7160034c0ec18d80525eccbb0588150a3))
* **ui:** separate client components from RSC ones, accordion refactor ([774933f](https://github.com/migpovrap/fox-ui/commit/774933fe8587c3d2985a74aa85a2d934ae9f2d67))


### Bug Fixes

* **alert:** refine Alert notification rendering ([7b195b3](https://github.com/migpovrap/fox-ui/commit/7b195b3a20740e9fa77bdd10b7f8bba59d2b0264))
* **carousel:** responsive overlay card typography with container queries ([45710ac](https://github.com/migpovrap/fox-ui/commit/45710ace1e6472aba7eaf057bfa5804726eec8f5))
* **checkbox:** minor Checkbox markup adjustment ([35af124](https://github.com/migpovrap/fox-ui/commit/35af124303b081cdf9d80190750a5a3e459371d9))
* **i18n:** forward closeLabel and removeLabel in internal wrappers ([8bc1cd9](https://github.com/migpovrap/fox-ui/commit/8bc1cd969a774ed77c209e6a6033c092040acd80))
* **member-card:** refine MemberCard image and action rendering ([bb09531](https://github.com/migpovrap/fox-ui/commit/bb095312d3df818891686d11f7f4e4adc992f954))
* **modal:** adjust Modal layout styles ([7a25936](https://github.com/migpovrap/fox-ui/commit/7a25936eab378fdd796dce8984e361e837d7d5e8))
* **modal:** close open dialog on unmount so navigation does not block page ([11b5d42](https://github.com/migpovrap/fox-ui/commit/11b5d42f0dbdf8f7bd610dfbd162e43c85969a4f))
* **selectable-card:** improve SelectableCard state and demo ([61a211e](https://github.com/migpovrap/fox-ui/commit/61a211ea94443411fbc6a9831404c455d12e18cb))
* **table:** adjust Table responsive cell styling ([4c8dc14](https://github.com/migpovrap/fox-ui/commit/4c8dc140bb289f0071656ed259d0aca29a37e5cb))
* **ui-tabs:** animation and corner blue accent line ([30c1e10](https://github.com/migpovrap/fox-ui/commit/30c1e10f19ff7151dbb35954260e4579cedb753f))
* **ui:** alert now fully respect dom hiearcky and mobile touch functions ([0bb25ee](https://github.com/migpovrap/fox-ui/commit/0bb25ee9837bcc7f38327779b578abc38f36c660))
* **ui:** align Alert and PageIndicator, fix BentoGrid corners, and refine font weights ([24d2240](https://github.com/migpovrap/fox-ui/commit/24d2240d47c2f60b353e94123804d343627beb95))
* **ui:** bento grid image sizes ([8bfde10](https://github.com/migpovrap/fox-ui/commit/8bfde10d0261829642701df3cebb3d9476e05efb))
* **ui:** box sizing and border boz to Textarea prevent overflow ([0020916](https://github.com/migpovrap/fox-ui/commit/0020916059ecf6b8c17cb53b0af7e86426c3b6d9))
* **ui:** button on action bar floating ([f4a543c](https://github.com/migpovrap/fox-ui/commit/f4a543c634d3efbf29f134a4a017fdbcbe122dd5))
* **ui:** closing and opening animation, alert style, and multple modals ([5ccde0d](https://github.com/migpovrap/fox-ui/commit/5ccde0ddf64900ea76f63dff40b68bd1b0235ca6))
* **ui:** color swatch now properly handles not being a button ([c9dfc93](https://github.com/migpovrap/fox-ui/commit/c9dfc93d32ed634ae9965e7c92725525ee303430))
* **ui:** colour picker re render loop ([6131efa](https://github.com/migpovrap/fox-ui/commit/6131efa96a88118158fd67119e8b2e9824964c1c))
* **ui:** confirm dialog ([b3d2ad4](https://github.com/migpovrap/fox-ui/commit/b3d2ad4f2e8cecec104f023c9d9d4a9d3d54c25e))
* **ui:** heading now supports custom color via param ([39b1df1](https://github.com/migpovrap/fox-ui/commit/39b1df1ae85a63a2e947eef8c7d258644e7ba210))
* **ui:** image agnostic ui support for image as react node ([33fc807](https://github.com/migpovrap/fox-ui/commit/33fc8075ff9cda07bc3585539eadbfd9aa9331fb))
* **ui:** mobile carousel touch drag and bento grid card imnage over ([9daed26](https://github.com/migpovrap/fox-ui/commit/9daed261bc975b7c3bb276cae370d43e2742d736))
* **ui:** modal sizes and close button ([d279fda](https://github.com/migpovrap/fox-ui/commit/d279fdae407b28d33be38fa83d56d03cdeb94ef9))
* **ui:** multi select with proper search action callback and debounce ([3d57275](https://github.com/migpovrap/fox-ui/commit/3d57275d98653e47912557eecfc600886b9d180e))
* **ui:** polish tokens, backdrop blur, Rubik typography, and English playground demos ([2d07442](https://github.com/migpovrap/fox-ui/commit/2d07442504e8f5a8cc72130c678b23e7c94604a9))
* **ui:** propagation of events on modals in complex components and ([b59e187](https://github.com/migpovrap/fox-ui/commit/b59e18725557739852f43b2516efa1b1a1c75940))
* **ui:** refine Accordion and ColorSwatch styles ([81b839b](https://github.com/migpovrap/fox-ui/commit/81b839bbb51defb6eec049c11ffa95b0a9791373))
* **ui:** remove react import as no longer needed by new react jsx ([3fb154b](https://github.com/migpovrap/fox-ui/commit/3fb154b96dc237f2f7662c1e67b57dd991f7489a))
* **ui:** scroll wheels with correct indexs to prevent execssieve renders ([b651754](https://github.com/migpovrap/fox-ui/commit/b6517540c372cf0ffedfc2d1917b20658801e366))

## 1.0.0 (2026-12-07)

Initial public release of `@migpovrap/fox-ui`.

### Features

- **Form Controls & Inputs**: `Button`, `Input`, `DateInput`, `HourInput`, `Textarea`, `Select`, `MultiSelect`, `SearchInput`, `Checkbox`, `Radio`, `RadioGroup`, `ToggleSwitch`, `ColourPicker`, `ColourSwatch`, `Field`, `Calendar`, and `TimePicker`.
- **Layout & Data Display**: `Container`, `Stack`, `Card`, `Divider`, `Tabs`, `Accordion`, `BentoGrid`, `Carousel`, `PageIndicator`, `Badge`, `Avatar`, `Heading`, `Text`, `ColourfulText`, `Timeline`, `ProfileCard`, `DetailCard`, and `SelectableCard`.
- **Tables**: `Table` primitives, `TableToolbar`, `TableFilterMultiSelect`, `TableFilterCascade`, `TableFilterDate`, `TableFiltersDrawer`, and controlled `DataTable` with declarative column filters, sorting, row selection, and `rowActions` menu/context-menu support.
- **Overlays & Feedback**: `Modal`, `Drawer`, `Popover`, `Tooltip`, `ConfirmDialog`, `InputDialog` (with `renderControl` slot), `DropdownMenu`, `ContextMenu`, `FloatingActionBar`, `Alert`, `Spinner`, `Skeleton`, `Progress`, and `EmptyState`.
- **Utilities & Hooks**: `cn`, `useMergedRef`, `useControllableState`, `useKeyboardShortcut`, and `useRequiredValidation`.
- **Theming & Packaging**: Pure `--ui-*` CSS custom properties wrapped in `@layer ui`, bundled `@fontsource-variable/rubik` typography, automatic per-component CSS imports (plus optional `./styles.css` and `./tokens.css`), RSC-safe `preserveModules` ESM build, and compile-time required `labels` / `Locale` props.
