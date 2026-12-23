import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { FiArrowRight as ArrowRight } from "react-icons/fi";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { Button, Container, Heading, ScrollButton, Stack, Text } from "@migpovrap/fox-ui";
import {
  FeaturesBento,
  FloatingNav,
  HeroInstallPill,
  Showcase,
  ShowcaseCarousel,
} from "@/components/Showcase";
import styles from "@/styles/pages/Home.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const QUICK_START_CODE = `import { Button, Badge, Stack } from "@migpovrap/fox-ui";

export function Example() {
  return (
    <Stack direction="row" gap="sm" align="center">
      <Button variant="solid" color="primary">Deploy</Button>
      <Badge variant="success">v1.1.0</Badge>
    </Stack>
  );
}`;

const FEATURES = [
  {
    title: "React 19 & RSC-Safe",
    description:
      'Pure presentational primitives (Heading, Text, Stack, Container, Card, Badge, Avatar, Divider, Field, ProfileCard, DetailCard, ColourfulText, ColourSwatch, Timeline, Table, OverlayCard, FeatureCard, BentoGrid.Item) emit zero "use client" directives.',
  },
  {
    title: "Automatic CSS & @layer ui",
    description:
      "Each component imports its own compiled CSS Module wrapped in @layer ui, so unlayered :root overrides in your globals.css always win regardless of import order. Optional @migpovrap/fox-ui/styles.css and @migpovrap/fox-ui/tokens.css entrypoints are also provided.",
  },
  {
    title: "Strict Compile-Time i18n",
    description:
      "Interactive components require explicit label props and date-fns Locale objects — TypeScript catches missing translations at compile time.",
  },
  {
    title: "Declarative DataTable",
    description:
      "Controlled DataTable<T> with declarative column filters (multi-select, cascade, date-range), automatic desktop popovers, mobile TableFiltersDrawer, TableToolbar, row selection, sorting, and declarative rowActions driving both dropdown and context menus.",
  },
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <FloatingNav basePath={basePath} />

      <main className={styles.main}>
        <Container size="lg" className={styles.hero}>
          <Stack align="center" gap="md" className={styles.heroCenter}>
            <img
              src={`${basePath}/fox-icon.png`}
              alt="Fox UI"
              width={96}
              height={96}
              className={styles.logo}
            />

            <h1 className={styles.heroTitle}>Fox UI</h1>

            <Text variant="muted" className={styles.heroSubtitle}>
              React 19 UI library built with CSS Modules and CSS custom properties.
            </Text>

            <Stack direction="row" gap="sm" align="center" justify="center" wrap>
              <Link href="/docs">
                <Button variant="solid" color="primary">
                  Get Started
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/docs/primitives/button">
                <Button variant="ghost" color="neutral">
                  Explore Components
                </Button>
              </Link>
            </Stack>

            <HeroInstallPill />
          </Stack>

          <ScrollButton targetId="use-case" ariaLabel="Scroll to interactive demo" size="lg" />
        </Container>

        <section id="use-case" className={styles.section}>
          <Container size="xl">
            <Stack align="center" gap="sm" className={styles.sectionHeader}>
              <span className={styles.eyebrow}>Real-World Use Case</span>
              <Heading level={2}>Interactive Application Workflow</Heading>
              <Text size="sm" variant="muted">
                Search, filter, right-click any row for details, add a member via Modal, or trigger
                loading &amp; success Alerts.
              </Text>
            </Stack>

            <Showcase />
          </Container>
        </section>

        <section className={styles.section}>
          <Container size="xl">
            <Stack align="center" gap="sm" className={styles.sectionHeader}>
              <span className={styles.eyebrow}>Architecture</span>
              <Heading level={2}>Features</Heading>
            </Stack>

            <FeaturesBento features={FEATURES} />
          </Container>
        </section>

        <section className={styles.section}>
          <Container size="lg">
            <Stack align="center" gap="sm" className={styles.sectionHeader}>
              <span className={styles.eyebrow}>Showcase</span>
              <Heading level={2}>Built with Fox UI</Heading>
              <Text size="sm" variant="muted">
                Production web applications powered end-to-end by @migpovrap/fox-ui.
              </Text>
            </Stack>

            <ShowcaseCarousel />
          </Container>
        </section>

        <section className={styles.section}>
          <Container size="xl" className={styles.quickStartGrid}>
            <Stack gap="sm" align="start">
              <span className={styles.eyebrow}>Quick Start</span>
              <Heading level={2}>Import and render immediately</Heading>
              <Text size="sm" variant="muted">
                No Tailwind preset, no global provider required. Styles load per component inside{" "}
                <code>@layer ui</code>.
              </Text>
              <Link href="/docs">
                <Button variant="solid" color="primary">
                  Read Documentation
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </Stack>

            <div>
              <CodeBlock lang="tsx" code={QUICK_START_CODE} />
            </div>
          </Container>
        </section>

        <footer className={styles.footer}>
          <Stack gap="sm" align="center">
            <Stack direction="row" gap="md" align="center" justify="center">
              <a
                href="https://github.com/migpovrap"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={styles.socialLink}>
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/miguelpraposo/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={styles.socialLink}>
                <FaLinkedin size={20} />
              </a>
              <a
                href="mailto:miguel.raposo@tecnico.ulisboa.pt"
                aria-label="Email"
                className={styles.socialLink}>
                <FaEnvelope size={20} />
              </a>
            </Stack>
            <Text size="sm" variant="muted">
              © 2026 Miguel Raposo. All rights reserved.
            </Text>
          </Stack>
        </footer>
      </main>
    </div>
  );
}
