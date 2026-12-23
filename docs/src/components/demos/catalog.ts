export interface ApiTypeRef {
  path: string;
  name: string;
  heading?: string;
}

export interface DocMeta {
  id: string;
  title: string;
  description: string;
  category: "primitives" | "components";
  apiTypes: ApiTypeRef[];
}

export const DOCS_CATALOG: DocMeta[] = [
  {
    id: "avatar",
    title: "Avatar",
    description: "Circular user avatar with image and initials fallback.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Avatar/Avatar.tsx",
        name: "AvatarProps",
      },
    ],
  },
  {
    id: "badge",
    title: "Badge",
    description: "Status badge with semantic variants and optional remove action.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Badge/Badge.tsx",
        name: "BadgeProps",
      },
    ],
  },
  {
    id: "button",
    title: "Button",
    description:
      "Interactive button primitive with variants, colors, sizes, shapes, and loading state.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Button/Button.tsx",
        name: "ButtonProps",
      },
    ],
  },
  {
    id: "calendar",
    title: "Calendar",
    description: "Accessible single and range date calendar powered by date-fns.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Calendar/Calendar.tsx",
        name: "CalendarSingleProps",
        heading: "CalendarSingleProps",
      },
      {
        path: "../src/components/Calendar/Calendar.tsx",
        name: "CalendarRangeProps",
        heading: "CalendarRangeProps",
      },
      {
        path: "../src/components/Calendar/Calendar.tsx",
        name: "CalendarDateRange",
        heading: "CalendarDateRange",
      },
    ],
  },
  {
    id: "checkbox",
    title: "Checkbox",
    description: "Checkbox input with label and indeterminate state support.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Checkbox/Checkbox.tsx",
        name: "CheckboxProps",
      },
    ],
  },
  {
    id: "colourfultext",
    title: "ColourfulText",
    description: "Multi-colour gradient or word-chunked text.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/ColourfulText/ColourfulText.tsx",
        name: "ColourfulTextProps",
      },
    ],
  },
  {
    id: "colourswatch",
    title: "ColourSwatch",
    description: "Clickable colour swatch indicator.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/ColourSwatch/ColourSwatch.tsx",
        name: "ColourSwatchProps",
      },
    ],
  },
  {
    id: "container",
    title: "Container",
    description: "Responsive max-width layout container.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Container/Container.tsx",
        name: "ContainerProps",
      },
    ],
  },
  {
    id: "copybutton",
    title: "CopyButton",
    description:
      "Animated icon button that copies text to the clipboard with a check confirmation.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/CopyButton/CopyButton.tsx",
        name: "CopyButtonProps",
        heading: "CopyButton",
      },
      {
        path: "../src/components/CopyButton/CopyButton.tsx",
        name: "CopyButtonFieldProps",
        heading: "CopyButton.Field",
      },
    ],
  },
  {
    id: "divider",
    title: "Divider",
    description: "Horizontal or vertical separator with optional centered label.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Divider/Divider.tsx",
        name: "DividerProps",
      },
    ],
  },
  {
    id: "drawer",
    title: "Drawer",
    description: "Slide-over drawer panel that adapts to mobile and desktop.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Drawer/Drawer.tsx",
        name: "DrawerProps",
        heading: "DrawerProps",
      },
      {
        path: "../src/components/Drawer/Drawer.tsx",
        name: "DrawerHeaderProps",
        heading: "DrawerHeaderProps",
      },
    ],
  },
  {
    id: "floatingcard",
    title: "FloatingCard",
    description:
      "Draggable floating surface card and pill container for overlay controls and toolbars.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/FloatingCard/FloatingCard.tsx",
        name: "FloatingCardProps",
        heading: "FloatingCard",
      },
      {
        path: "../src/components/FloatingCard/FloatingCard.tsx",
        name: "FloatingCardHeaderProps",
        heading: "FloatingCard.Header",
      },
      {
        path: "../src/components/FloatingCard/FloatingCard.tsx",
        name: "FloatingCardBodyProps",
        heading: "FloatingCard.Body",
      },
      {
        path: "../src/components/FloatingCard/FloatingCard.tsx",
        name: "FloatingCardHandleProps",
        heading: "FloatingCard.Handle",
      },
      {
        path: "../src/components/FloatingCard/FloatingCard.tsx",
        name: "FloatingCardDividerProps",
        heading: "FloatingCard.Divider",
      },
    ],
  },
  {
    id: "heading",
    title: "Heading",
    description: "Semantic heading typography primitive (h1–h6).",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Heading/Heading.tsx",
        name: "HeadingProps",
      },
    ],
  },
  {
    id: "input",
    title: "Input",
    description: "Text input with label, helper text, and validation error state.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Input/Input.tsx",
        name: "InputProps",
      },
    ],
  },
  {
    id: "modal",
    title: "Modal",
    description: "Accessible dialog modal with Header, Body, and Footer slots.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Modal/Modal.tsx",
        name: "ModalProps",
        heading: "ModalProps",
      },
      {
        path: "../src/components/Modal/Modal.tsx",
        name: "ModalHeaderProps",
        heading: "ModalHeaderProps",
      },
    ],
  },
  {
    id: "pageindicator",
    title: "PageIndicator",
    description: "Dot pagination indicator for carousels and multi-step views.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/PageIndicator/PageIndicator.tsx",
        name: "PageIndicatorProps",
      },
    ],
  },
  {
    id: "pillselector",
    title: "PillSelector",
    description: "Animated segmented pill selector.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/PillSelector/PillSelector.tsx",
        name: "PillSelectorProps",
      },
    ],
  },
  {
    id: "popover",
    title: "Popover",
    description: "Anchored popover on desktop that adapts to a bottom drawer on mobile.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Popover/Popover.tsx",
        name: "PopoverProps",
      },
    ],
  },
  {
    id: "progress",
    title: "Progress",
    description: "Linear progress bar with optional percentage readout.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Progress/Progress.tsx",
        name: "ProgressProps",
      },
    ],
  },
  {
    id: "radio",
    title: "Radio & RadioGroup",
    description: "Accessible radio button group and individual radio items.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Radio/RadioGroup.tsx",
        name: "RadioGroupProps",
        heading: "RadioGroupProps",
      },
      {
        path: "../src/components/Radio/Radio.tsx",
        name: "RadioProps",
        heading: "RadioProps",
      },
    ],
  },
  {
    id: "scrollbutton",
    title: "ScrollButton",
    description:
      "Animated downward scroll button that smoothly scrolls a target section into view.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/ScrollButton/ScrollButton.tsx",
        name: "ScrollButtonProps",
      },
    ],
  },
  {
    id: "skeleton",
    title: "Skeleton",
    description: "Loading placeholder skeleton with pulse and wave animations.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Skeleton/Skeleton.tsx",
        name: "SkeletonProps",
      },
    ],
  },
  {
    id: "spinner",
    title: "Spinner",
    description: "Loading spinner with success and error completion states.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Spinner/Spinner.tsx",
        name: "SpinnerProps",
      },
    ],
  },
  {
    id: "stack",
    title: "Stack",
    description: "Flexbox layout stack for row and column spacing.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Stack/Stack.tsx",
        name: "StackProps",
      },
    ],
  },
  {
    id: "text",
    title: "Text",
    description: "Body copy typography primitive.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Text/Text.tsx",
        name: "TextProps",
      },
    ],
  },
  {
    id: "textarea",
    title: "Textarea",
    description: "Multi-line text area with label, resize mode, and error state.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Textarea/Textarea.tsx",
        name: "TextareaProps",
      },
    ],
  },
  {
    id: "timepicker",
    title: "TimePicker",
    description: "Single or range time picker with 12h/24h support.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/TimePicker/TimePicker.tsx",
        name: "SingleTimePickerProps",
        heading: "SingleTimePickerProps",
      },
      {
        path: "../src/components/TimePicker/TimePicker.tsx",
        name: "RangeTimePickerProps",
        heading: "RangeTimePickerProps",
      },
    ],
  },
  {
    id: "toggleswitch",
    title: "ToggleSwitch",
    description: "Accessible boolean toggle switch.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/ToggleSwitch/ToggleSwitch.tsx",
        name: "ToggleSwitchProps",
      },
    ],
  },
  {
    id: "tooltip",
    title: "Tooltip",
    description: "Hover and focus tooltip with directional placement.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/Tooltip/Tooltip.tsx",
        name: "TooltipProps",
      },
    ],
  },
  {
    id: "wheelpicker",
    title: "WheelPicker",
    description: "Touch-friendly drum wheel picker.",
    category: "primitives",
    apiTypes: [
      {
        path: "../src/components/WheelPicker/WheelPicker.tsx",
        name: "WheelPickerProps",
      },
    ],
  },
  {
    id: "accordion",
    title: "Accordion",
    description: "Collapsible content sections with single or multiple open items.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Accordion/Accordion.tsx",
        name: "AccordionProps",
        heading: "AccordionProps",
      },
      {
        path: "../src/components/Accordion/Accordion.tsx",
        name: "AccordionItemProps",
        heading: "AccordionItemProps",
      },
    ],
  },
  {
    id: "alert",
    title: "Alert / Toast",
    description: "Toast notifications powered by Sonner and Fox UI tokens.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Alert/Alert.tsx",
        name: "ToasterProps",
        heading: "ToasterProps",
      },
      {
        path: "../src/components/Alert/Alert.tsx",
        name: "ToastProps",
        heading: "ToastProps",
      },
    ],
  },
  {
    id: "barchart",
    title: "BarChart",
    description: "Interactive vertical bar chart.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/BarChart/BarChart.tsx",
        name: "BarChartProps",
      },
    ],
  },
  {
    id: "barlist",
    title: "BarList",
    description: "Ranked horizontal bar list.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/BarList/BarList.tsx",
        name: "BarListProps",
      },
    ],
  },
  {
    id: "bentogrid",
    title: "BentoGrid",
    description: "Responsive bento grid layout with span support.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/BentoGrid/BentoGridRoot.tsx",
        name: "BentoGridProps",
        heading: "BentoGridProps",
      },
      {
        path: "../src/components/BentoGrid/BentoGrid.tsx",
        name: "BentoGridItemProps",
        heading: "BentoGridItemProps",
      },
    ],
  },
  {
    id: "card",
    title: "Card",
    description: "Surface container with Header, Body, and Footer compound slots.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Card/Card.tsx",
        name: "CardProps",
        heading: "CardProps",
      },
      {
        path: "../src/components/Card/Card.tsx",
        name: "CardHeaderProps",
        heading: "CardHeaderProps",
      },
    ],
  },
  {
    id: "carousel",
    title: "Carousel",
    description: "Responsive multi-slide carousel with arrows, dots, and feature cards.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Carousel/Carousel.tsx",
        name: "CarouselProps",
      },
    ],
  },
  {
    id: "colourpicker",
    title: "ColourPicker",
    description: "Interactive HSV colour picker with hex input and presets.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/ColourPicker/ColourPicker.tsx",
        name: "ColourPickerProps",
      },
    ],
  },
  {
    id: "confirmdialog",
    title: "ConfirmDialog",
    description: "Confirmation modal dialog with destructive action styling.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/ConfirmDialog/ConfirmDialog.tsx",
        name: "ConfirmDialogProps",
      },
    ],
  },
  {
    id: "contextmenu",
    title: "ContextMenu",
    description: "Right-click and long-press context menu.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/ContextMenu/ContextMenu.tsx",
        name: "ContextMenuProps",
      },
    ],
  },
  {
    id: "dateinput",
    title: "DateInput",
    description: "Date input field with Calendar popover/drawer.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Input/DateInput.tsx",
        name: "DateInputProps",
      },
    ],
  },
  {
    id: "dropdownmenu",
    title: "DropdownMenu",
    description: "Action menu that adapts to a mobile drawer on small screens.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/DropdownMenu/DropdownMenu.tsx",
        name: "DropdownMenuProps",
        heading: "DropdownMenuProps",
      },
      {
        path: "../src/components/DropdownMenu/DropdownMenu.tsx",
        name: "DropdownMenuContentProps",
        heading: "DropdownMenuContentProps",
      },
      {
        path: "../src/components/DropdownMenu/DropdownMenu.tsx",
        name: "DropdownMenuItemProps",
        heading: "DropdownMenuItemProps",
      },
    ],
  },
  {
    id: "emptystate",
    title: "EmptyState",
    description: "Empty state placeholder with icon, message, and primary action.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/EmptyState/EmptyState.tsx",
        name: "EmptyStateProps",
      },
    ],
  },
  {
    id: "field",
    title: "Field",
    description: "Form field wrapper with label, description, required indicator, and error.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Field/Field.tsx",
        name: "FieldProps",
      },
    ],
  },
  {
    id: "floatingactionbar",
    title: "FloatingActionBar",
    description: "Floating bulk-selection action bar.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/FloatingActionBar/FloatingActionBar.tsx",
        name: "FloatingActionBarProps",
      },
    ],
  },
  {
    id: "heatmapmatrix",
    title: "HeatmapMatrix",
    description: "Matrix heatmap that transposes or scrolls on mobile.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/HeatmapMatrix/HeatmapMatrix.tsx",
        name: "HeatmapMatrixProps",
      },
    ],
  },
  {
    id: "hourinput",
    title: "HourInput",
    description: "Time input field with TimePicker popover/drawer.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Input/HourInput.tsx",
        name: "SingleHourInputProps",
        heading: "SingleHourInputProps",
      },
      {
        path: "../src/components/Input/HourInput.tsx",
        name: "RangeHourInputProps",
        heading: "RangeHourInputProps",
      },
    ],
  },
  {
    id: "inputdialog",
    title: "InputDialog",
    description: "Modal dialog prompting for a single text or custom control value.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/InputDialog/InputDialog.tsx",
        name: "InputDialogProps",
      },
    ],
  },
  {
    id: "multiselect",
    title: "MultiSelect",
    description: "Searchable multi-select and async combobox.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/MultiSelect/MultiSelect.tsx",
        name: "MultiSelectProps",
      },
    ],
  },
  {
    id: "profilecard",
    title: "Profile & Detail Cards",
    description: "Entity profile card and structured detail summary card.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/ProfileCard/ProfileCard.tsx",
        name: "ProfileCardProps",
        heading: "ProfileCardProps",
      },
      {
        path: "../src/components/DetailCard/DetailCard.tsx",
        name: "DetailCardProps",
        heading: "DetailCardProps",
      },
    ],
  },
  {
    id: "searchinput",
    title: "SearchInput",
    description: "Search input with clear button and optional trailing action.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/SearchInput/SearchInput.tsx",
        name: "SearchInputProps",
      },
    ],
  },
  {
    id: "segmentedbar",
    title: "SegmentedBar",
    description: "Proportional segmented bar with legend.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/SegmentedBar/SegmentedBar.tsx",
        name: "SegmentedBarProps",
      },
    ],
  },
  {
    id: "select",
    title: "Select",
    description: "Accessible select dropdown that adapts to a drawer on mobile.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Select/Select.tsx",
        name: "SelectProps",
      },
    ],
  },
  {
    id: "selectablecard",
    title: "SelectableCard",
    description: "Interactive card for single or multi-selection.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/SelectableCard/SelectableCard.tsx",
        name: "SelectableCardProps",
      },
    ],
  },
  {
    id: "statgroup",
    title: "StatGroup",
    description: "Responsive KPI stat summary grid.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/StatGroup/StatGroup.tsx",
        name: "StatGroupProps",
      },
    ],
  },
  {
    id: "table",
    title: "Table",
    description: "Responsive data table primitives and DataTable.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Table/Table.tsx",
        name: "TableProps",
        heading: "TableProps",
      },
      {
        path: "../src/components/Table/DataTable.tsx",
        name: "DataTableProps",
        heading: "DataTableProps",
      },
    ],
  },
  {
    id: "tabs",
    title: "Tabs",
    description: "Accessible tabbed interface.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Tabs/Tabs.tsx",
        name: "TabsProps",
      },
    ],
  },
  {
    id: "navbar",
    title: "Navbar",
    description: "Top navigation bar with brand, links, and trailing actions.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Navbar/Navbar.tsx",
        name: "NavbarProps",
      },
    ],
  },
  {
    id: "timeline",
    title: "Timeline",
    description: "Vertical status timeline.",
    category: "components",
    apiTypes: [
      {
        path: "../src/components/Timeline/Timeline.tsx",
        name: "TimelineProps",
        heading: "TimelineProps",
      },
      {
        path: "../src/components/Timeline/Timeline.tsx",
        name: "TimelineItemProps",
        heading: "TimelineItemProps",
      },
    ],
  },
];

export const PRIMITIVES_CATALOG = DOCS_CATALOG.filter((entry) => entry.category === "primitives");
export const COMPONENTS_CATALOG = DOCS_CATALOG.filter((entry) => entry.category === "components");

export function getDocMeta(category: string, id: string): DocMeta | undefined {
  return DOCS_CATALOG.find((entry) => entry.category === category && entry.id === id);
}

export function getDocMetaById(id: string): DocMeta | undefined {
  return DOCS_CATALOG.find((entry) => entry.id === id);
}
