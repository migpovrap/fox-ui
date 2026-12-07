import { Card, Stack, Text } from "@miguelraposo/fox-ui";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";
import styles from "./DocsPage.module.css";

const PALETTE_SWATCHES = [
  { token: "--ui-primary", value: "#2863fd" },
  { token: "--ui-primary-hover", value: "#258be3" },
  { token: "--ui-secondary", value: "#258be3" },
  { token: "--ui-secondary-light", value: "#d4e6f6" },
  { token: "--ui-info", value: "#3b82f6" },
  { token: "--ui-success", value: "#10b981" },
  { token: "--ui-warning", value: "#f59e0b" },
  { token: "--ui-danger", value: "#ef4444" },
  { token: "--ui-neutral", value: "#64748b" },
  { token: "--ui-bg", value: "#f2f2f7" },
  { token: "--ui-surface", value: "#ffffff" },
  { token: "--ui-fg", value: "#333333" },
];

const TOKEN_ROWS = [
  {
    name: "--ui-primary",
    type: "color",
    defaultValue: "#2863fd",
    description: "Primary brand accent",
  },
  {
    name: "--ui-primary-hover",
    type: "color",
    defaultValue: "#258be3",
    description: "Primary hover state",
  },
  {
    name: "--ui-primary-subtle",
    type: "color",
    defaultValue: "rgba(40, 99, 253, 0.1)",
    description: "Subtle primary surface tint",
  },
  {
    name: "--ui-secondary",
    type: "color",
    defaultValue: "#258be3",
    description: "Secondary brand accent",
  },
  {
    name: "--ui-secondary-light",
    type: "color",
    defaultValue: "#d4e6f6",
    description: "Soft secondary tint",
  },
  {
    name: "--ui-font",
    type: "font-family",
    defaultValue: '"Rubik Variable", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    description: "Default library font stack",
  },
  {
    name: "--ui-radius-sm / md / lg",
    type: "length",
    defaultValue: "4px / 8px / 12px",
    description: "Corner radius scale",
  },
  {
    name: "--ui-z-modal / popover / toast",
    type: "number",
    defaultValue: "1000 / 1100 / 1200",
    description: "Layering z-index scale",
  },
];

export default function ThemingPage() {
  return (
    <div className={styles.docs}>
      <PageHeader
        title="Theming & Tokens"
        description="Override any --ui-* CSS custom property in your unlayered globals.css — @layer ui guarantees your overrides always win."
      />

      <Card variant="flat">
        <Card.Header title="Default Palette" description="Light-mode palette." />
        <Card.Body>
          <div className={styles.swatchGrid}>
            {PALETTE_SWATCHES.map((item) => (
              <div key={item.token} className={styles.swatchCard}>
                <div
                  className={styles.swatchPreview}
                  style={{ backgroundColor: `var(${item.token})` }}
                />
                <div className={styles.swatchMeta}>
                  <span className={styles.tokenName}>{item.token}</span>
                  <span className={styles.tokenValue}>{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>

      <Card variant="flat">
        <Card.Header
          title="Overriding Tokens in Your App"
          description="Define :root overrides in your own stylesheet without !important."
        />
        <Card.Body>
          <Stack gap="md">
            <Text size="sm">
              Because all Fox UI styles live inside <code>@layer ui</code>, any unlayered{" "}
              <code>:root</code> rule in your application stylesheet takes precedence regardless of
              CSS import order.
            </Text>
            <pre className={styles.code}>
              <code>{`:root {
  --ui-primary: #7c3aed;
  --ui-primary-hover: #6d28d9;
  --ui-secondary: #1e1b4b;
  --ui-font: "Inter", system-ui, sans-serif;
  --ui-radius-md: 10px;
}`}</code>
            </pre>
          </Stack>
        </Card.Body>
      </Card>

      <PropsTable title="Core Design Tokens" props={TOKEN_ROWS} />
    </div>
  );
}
