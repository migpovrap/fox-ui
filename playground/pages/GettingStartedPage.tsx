import { Badge, Card, Stack, Text } from "@miguelraposo/fox-ui";
import { PageHeader } from "../components/PageHeader";
import styles from "./DocsPage.module.css";

const RSC_COMPONENTS = [
  "Avatar",
  "Badge",
  "BentoGrid.Item",
  "Card",
  "ColourfulText",
  "ColourSwatch",
  "Container",
  "DetailCard",
  "Divider",
  "EmptyState",
  "FeatureCard",
  "Heading",
  "OverlayCard",
  "ProfileCard",
  "Skeleton",
  "Spinner",
  "Stack",
  "Table",
  "Text",
  "Timeline",
];

export default function GettingStartedPage() {
  return (
    <div className={styles.docs}>
      <PageHeader
        title="Getting Started"
        description="Install @miguelraposo/fox-ui, import components with zero CSS setup, and customize tokens via CSS @layer ui."
      />

      <Card variant="flat">
        <Card.Header title="1. Installation" description="Requires React 19 or newer." />
        <Card.Body>
          <pre className={styles.code}>
            <code>{`pnpm add @miguelraposo/fox-ui\n# or\nnpm install @miguelraposo/fox-ui`}</code>
          </pre>
        </Card.Body>
      </Card>

      <Card variant="flat">
        <Card.Header
          title="2. Automatic Styles & CSS @layer ui"
          description="Every component ships its own compiled CSS Module wrapped in @layer ui."
        />
        <Card.Body>
          <Stack gap="md">
            <Text size="sm">
              Just import components directly — no separate stylesheet import is required. If you
              prefer a single global stylesheet, you can optionally import{" "}
              <code>@miguelraposo/fox-ui/styles.css</code> or{" "}
              <code>@miguelraposo/fox-ui/tokens.css</code>.
            </Text>
            <pre className={styles.code}>
              <code>{`import { Button, Badge, Stack } from "@miguelraposo/fox-ui";

export function Example() {
  return (
    <Stack direction="row" gap="sm" align="center">
      <Button variant="solid" color="primary">Continue</Button>
      <Badge variant="info">v1.0.0</Badge>
    </Stack>
  );
}`}</code>
            </pre>
          </Stack>
        </Card.Body>
      </Card>

      <Card variant="flat">
        <Card.Header
          title="3. React Server Components (RSC)"
          description="Pure presentational primitives emit zero 'use client' directives so they render directly as Server Components in Next.js App Router."
        />
        <Card.Body>
          <div className={styles.rscGrid}>
            {RSC_COMPONENTS.map((name) => (
              <Badge key={name} variant="outline">
                {name}
              </Badge>
            ))}
          </div>
        </Card.Body>
      </Card>

      <Card variant="flat">
        <Card.Header
          title="4. Explicit i18n at Compile Time"
          description="Interactive components require explicit label props and date-fns Locale objects instead of shipping hardcoded default strings."
        />
        <Card.Body>
          <pre className={styles.code}>
            <code>{`import { Modal, DateInput } from "@miguelraposo/fox-ui";
import { enUS } from "date-fns/locale";

<Modal open={open} onClose={onClose} title="Confirm" closeLabel="Close">
  <DateInput
    locale={enUS}
    mobileDrawerTitle="Select date"
    closeLabel="Close"
  />
</Modal>`}</code>
          </pre>
        </Card.Body>
      </Card>
    </div>
  );
}
