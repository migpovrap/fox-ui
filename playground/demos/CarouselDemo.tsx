import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { Badge, Button, Card, Carousel, Stack, Text } from "@migpovrap/fox-ui";
import { FiArrowRight, FiCalendar, FiExternalLink } from "react-icons/fi";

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
    badge: <Badge variant="primary">v1.0 Release</Badge>,
    subtitle: "Architecture",
    title: "Standalone Component Suite",
    description: (
      <>
        <Text variant="muted">
          Modular React 19 primitives engineered with CSS Modules and zero Tailwind runtime.
        </Text>
        <Text variant="muted">
          Explore the <a href="https://github.com/migpovrap">getting started guide</a> or review{" "}
          <a href="https://github.com/migpovrap">token overrides</a> for your app.
        </Text>
      </>
    ),
    actions: (
      <Button size="sm" variant="solid">
        Explore Event <FiArrowRight />
      </Button>
    ),
  },
  {
    id: "workshops",
    badge: <Badge variant="secondary">Hands-on</Badge>,
    subtitle: "Weekly Series",
    title: "Technical Workshops & Bootcamps",
    description: (
      <>
        <Text variant="muted">
          From Python and C fundamentals to distributed systems and Rust, our workshops help
          students bridge classroom concepts and real-world engineering tooling.
        </Text>
        <ul>
          <li>Beginner-friendly sessions every semester</li>
          <li>
            Open-source materials published on <a href="https://github.com/migpovrap">GitHub</a>
          </li>
        </ul>
      </>
    ),
    actions: (
      <Button size="sm" variant="outline">
        <FiCalendar /> View Upcoming Dates
      </Button>
    ),
  },
  {
    id: "merch",
    badge: <Badge variant="info">Store</Badge>,
    subtitle: "Brand Kit",
    title: "Custom Themes & Presets",
    description: (
      <>
        <Text variant="muted">
          Override primary, secondary, surface, and radius tokens in seconds with clean CSS
          variables.
        </Text>
        <Text variant="muted">
          Check the <a href="https://github.com/migpovrap">theming guide</a> or inspect{" "}
          <a href="https://github.com/migpovrap">installation steps</a>.
        </Text>
      </>
    ),
    actions: (
      <Button size="sm" variant="solid">
        Visit Shop <FiExternalLink />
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

export const CarouselDemo = () => {
  const [controlledSlide, setControlledSlide] = useState(0);

  return (
    <DemoPage
      title="Carousel"
      description="Responsive carousel wrapper with drag physics, infinite loop, hover overlay cards, and single-slide feature highlights.">
      <DemoPage.Card
        title="Overlay Card Carousel (3 per row + Autoplay)"
        description="Drag to slide, or hover/focus any card to reveal its title and description overlay.">
        <Carousel
          slidesPerView={3}
          autoplay={3500}
          labels={{
            previous: "Previous slide",
            next: "Next slide",
            pagination: "Slide pagination",
            slide: (i) => `Slide ${i}`,
          }}>
          {ACTIVITIES.map((activity) => (
            <Carousel.OverlayCard
              key={activity.id}
              title={activity.title}
              description={activity.description}
            />
          ))}
        </Carousel>
      </DemoPage.Card>

      <DemoPage.Card
        title="Feature Card Carousel (1 per row, Image Left + Rich Description)"
        description="Clean split layout directly on the page background with outside arrows, pagination dots, and rich text.">
        <Stack gap="sm">
          <Carousel
            slidesPerView={1}
            arrowPlacement="outside"
            showDots={true}
            activeIndex={controlledSlide}
            onSlideChange={setControlledSlide}
            labels={{
              previous: "Previous slide",
              next: "Next slide",
              pagination: "Slide pagination",
              slide: (i) => `Slide ${i}`,
            }}>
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
          <Text size="sm" variant="muted">
            Active feature slide: {controlledSlide + 1} / {FEATURE_HIGHLIGHTS.length}
          </Text>
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Generic Component Carousel (4 per row)"
        description="Wrap any @migpovrap/fox-ui components (such as Card) inside Carousel or Carousel.Item.">
        <Carousel
          slidesPerView={4}
          showDots={true}
          labels={{
            previous: "Previous slide",
            next: "Next slide",
            pagination: "Slide pagination",
            slide: (i) => `Slide ${i}`,
          }}>
          {QUICK_MODULES.map((mod) => (
            <Carousel.Item key={mod.id}>
              <Card variant="elevated">
                <Card.Header title={mod.title} action={<Badge size="sm">{mod.tag}</Badge>} />
                <Card.Body>
                  <Text size="sm" variant="muted">
                    {mod.meta}
                  </Text>
                </Card.Body>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>
      </DemoPage.Card>
    </DemoPage>
  );
};
