import { Badge, Button, Card, Carousel, Text } from "@migpovrap/fox-ui";
import { FiArrowRight, FiCalendar, FiExternalLink } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

const ACTIVITIES = [
  {
    id: "design-tokens",
    title: "Design Tokens",
    description:
      "Pure --ui-* CSS custom properties wrapped in @layer ui for effortless brand theming.",
  },
  {
    id: "data-table",
    title: "Declarative DataTable",
    description: "Controlled table with column filters, sorting, row selection, and context menus.",
  },
  {
    id: "rsc-ready",
    title: "React Server Components",
    description:
      "Presentational primitives ship without client directives for zero-overhead server rendering.",
  },
  {
    id: "accessibility",
    title: "Keyboard & Touch Ready",
    description: "Full keyboard navigation, focus-visible rings, and responsive mobile drawers.",
  },
  {
    id: "type-safe",
    title: "Strict TypeScript i18n",
    description:
      "Compile-time label props ensure every interactive control has explicit translations.",
  },
];

const FEATURE_HIGHLIGHTS = [
  {
    id: "annual-release",
    badge: <Badge variant="primary">v1.1 Release</Badge>,
    subtitle: "Architecture",
    title: "Standalone Component Suite",
    description: (
      <>
        <Text variant="muted" style={{ margin: 0 }}>
          Modular React 19 primitives engineered with CSS Modules and zero Tailwind runtime.
        </Text>
        <Text variant="muted" style={{ margin: "0.5rem 0 0" }}>
          Explore the getting started guide or review token overrides for your app.
        </Text>
      </>
    ),
    actions: (
      <Button size="sm" variant="solid">
        Explore Docs <FiArrowRight />
      </Button>
    ),
  },
  {
    id: "responsive-layouts",
    badge: <Badge variant="secondary">Adaptive</Badge>,
    subtitle: "Mobile & Desktop",
    title: "Responsive Layout Primitives",
    description: (
      <>
        <Text variant="muted" style={{ margin: 0 }}>
          Interactive overlays automatically switch from anchored desktop popovers to mobile drawers
          with zero extra wiring.
        </Text>
        <ul
          style={{
            margin: "0.5rem 0 0",
            paddingInlineStart: "1.25rem",
            color: "var(--ui-fg-light)",
            fontSize: "0.875rem",
          }}>
          <li>CSS Modules scoped under @layer ui</li>
          <li>Touch-friendly drag physics and keyboard navigation</li>
        </ul>
      </>
    ),
    actions: (
      <Button size="sm" variant="outline">
        <FiCalendar /> View Examples
      </Button>
    ),
  },
  {
    id: "themes",
    badge: <Badge variant="info">Theming</Badge>,
    subtitle: "Brand Kit",
    title: "Custom Themes & Presets",
    description: (
      <Text variant="muted" style={{ margin: 0 }}>
        Override primary, secondary, surface, and radius tokens in seconds with clean CSS variables.
      </Text>
    ),
    actions: (
      <Button size="sm" variant="solid">
        Inspect Tokens <FiExternalLink />
      </Button>
    ),
  },
];

const QUICK_MODULES = [
  { id: "m1", title: "2 Cards / Row", meta: "Compact grid item", tag: "Layout" },
  { id: "m2", title: "3 Cards / Row", meta: "Default desktop view", tag: "Carousel" },
  { id: "m3", title: "4 Cards / Row", meta: "High density shelf", tag: "Catalog" },
  { id: "m4", title: "Keyboard Support", meta: "Left & Right arrows", tag: "A11y" },
  { id: "m5", title: "Drag Physics", meta: "Inertia & snap", tag: "Touch" },
  { id: "m6", title: "Controlled State", meta: "activeIndex support", tag: "React 19" },
];

const CAROUSEL_LABELS = {
  previous: "Previous slide",
  next: "Next slide",
  pagination: "Slide pagination",
  slide: (index: number) => `Slide ${index}`,
};

function CarouselDemo({
  variant = "feature",
  showArrows = true,
  showDots = true,
  loop = false,
}: {
  variant?: "overlay" | "feature" | "cards";
  showArrows?: boolean;
  showDots?: boolean;
  loop?: boolean;
}) {
  if (variant === "overlay") {
    return (
      <div style={{ width: "100%", maxWidth: 1280 }}>
        <Carousel
          slidesPerView={3}
          autoplay={3500}
          showArrows={showArrows}
          showDots={showDots}
          loop={loop}
          labels={CAROUSEL_LABELS}>
          {ACTIVITIES.map((activity) => (
            <Carousel.OverlayCard
              key={activity.id}
              title={activity.title}
              description={activity.description}
            />
          ))}
        </Carousel>
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div style={{ width: "100%", maxWidth: 1280 }}>
        <Carousel
          slidesPerView={4}
          showArrows={showArrows}
          showDots={showDots}
          loop={loop}
          labels={CAROUSEL_LABELS}>
          {QUICK_MODULES.map((mod) => (
            <Carousel.Item key={mod.id}>
              <Card variant="elevated">
                <Card.Header title={mod.title} action={<Badge size="sm">{mod.tag}</Badge>} />
                <Card.Body>
                  <Text size="sm" variant="muted" style={{ margin: 0 }}>
                    {mod.meta}
                  </Text>
                </Card.Body>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: 1280 }}>
      <Carousel
        slidesPerView={1}
        arrowPlacement="outside"
        showArrows={showArrows}
        showDots={showDots}
        loop={loop}
        labels={CAROUSEL_LABELS}>
        {FEATURE_HIGHLIGHTS.map((item) => (
          <Carousel.FeatureCard
            key={item.id}
            badge={item.badge}
            subtitle={item.subtitle}
            title={item.title}
            description={item.description}
            actions={item.actions}
          />
        ))}
      </Carousel>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "carousel",
  title: "Carousel",
  controls: [
    {
      name: "variant",
      label: "Type",
      type: "select",
      options: [
        { value: "feature", label: "Feature" },
        { value: "overlay", label: "Overlay" },
        { value: "cards", label: "Cards" },
      ],
      defaultValue: "feature",
    },
    { name: "showArrows", label: "Show Arrows", type: "boolean", defaultValue: true },
    { name: "showDots", label: "Show Dots", type: "boolean", defaultValue: true },
    { name: "loop", label: "Loop", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <CarouselDemo
      variant={(props.variant as "overlay" | "feature" | "cards") ?? "feature"}
      showArrows={Boolean(props.showArrows)}
      showDots={Boolean(props.showDots)}
      loop={Boolean(props.loop)}
    />
  ),
  formatCode: (props) =>
    `import { Carousel } from "@migpovrap/fox-ui";\n\n<Carousel slidesPerView={${
      props.variant === "feature" ? 1 : props.variant === "cards" ? 4 : 3
    }} showArrows={${props.showArrows}} showDots={${props.showDots}}${
      props.loop ? " loop" : ""
    } labels={carouselLabels}>\n  ...\n</Carousel>`,
};
