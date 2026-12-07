import { useState } from "react";
import { Card, Heading, Stack, Text } from "@miguelraposo/fox-ui";
import { FiCheck, FiCopy } from "react-icons/fi";
import { PageHeader } from "../components/PageHeader";
import styles from "./DocsPage.module.css";

const INSTALL_CMD = "pnpm add @miguelraposo/fox-ui";

const QUICK_START_CODE = `import { Button, Badge, Stack } from "@miguelraposo/fox-ui";

export function Example() {
  return (
    <Stack direction="row" gap="sm" align="center">
      <Button variant="solid" color="primary">
        Continue
      </Button>
      <Badge variant="info">v1.0.0</Badge>
    </Stack>
  );
}`;

const HIGHLIGHTS = [
  {
    title: "Zero CSS Setup",
    description:
      "Styles load per component inside @layer ui. Override any --ui-* token in globals.css.",
  },
  {
    title: "RSC-Safe",
    description:
      'Presentational primitives emit no "use client" directives for Next.js App Router.',
  },
  {
    title: "Compile-Time i18n",
    description: "Interactive components require explicit labels and date-fns Locale props.",
  },
];

export default function GettingStartedPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(INSTALL_CMD);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={styles.docs}>
      <PageHeader
        title="Getting Started"
        description="React 19 component library built with CSS Modules and @layer ui."
      />

      <Card variant="flat">
        <Card.Header title="Install" description="Requires React 19 or newer." />
        <Card.Body>
          <div className={styles.installRow}>
            <code className={styles.installCode}>{INSTALL_CMD}</code>
            <button type="button" className={styles.copyBtn} onClick={handleCopy}>
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </Card.Body>
      </Card>

      <Card variant="flat">
        <Card.Header
          title="Quick Start"
          description="Import components directly — styles load automatically."
        />
        <Card.Body>
          <Stack gap="md">
            <pre className={styles.code}>
              <code>{QUICK_START_CODE}</code>
            </pre>
            <Text size="sm" variant="muted" style={{ margin: 0 }}>
              Optional global imports: <code>@miguelraposo/fox-ui/styles.css</code> or{" "}
              <code>@miguelraposo/fox-ui/tokens.css</code>.
            </Text>
          </Stack>
        </Card.Body>
      </Card>

      <div className={styles.highlightsGrid}>
        {HIGHLIGHTS.map((item) => (
          <Card key={item.title} variant="flat" className={styles.highlightCard}>
            <Card.Body>
              <Stack gap="sm">
                <Heading level={5} style={{ margin: 0 }}>
                  {item.title}
                </Heading>
                <Text size="sm" variant="muted" style={{ margin: 0 }}>
                  {item.description}
                </Text>
              </Stack>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
}
