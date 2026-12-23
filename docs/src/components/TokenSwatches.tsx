import { ColourSwatch, Stack } from "@migpovrap/fox-ui";
import styles from "@/styles/components/TokenSwatches.module.css";

interface TokenItem {
  name: string;
  value: string;
  desc: string;
}

interface TokenGroup {
  title: string;
  isColor?: boolean;
  tokens: TokenItem[];
}

const TOKEN_GROUPS: TokenGroup[] = [
  {
    title: "Brand",
    isColor: true,
    tokens: [
      { name: "--ui-primary", value: "#ea580c", desc: "Primary Fox orange accent" },
      { name: "--ui-primary-hover", value: "#c2410c", desc: "Primary hover state" },
      {
        name: "--ui-primary-subtle",
        value: "rgba(234, 88, 12, 0.1)",
        desc: "Subtle primary surface tint",
      },
      { name: "--ui-secondary", value: "#27272a", desc: "Secondary charcoal brand accent" },
      { name: "--ui-secondary-light", value: "#ffedd5", desc: "Soft warm peach tint" },
    ],
  },
  {
    title: "Surfaces & Text",
    isColor: true,
    tokens: [
      { name: "--ui-bg", value: "#f2f2f7", desc: "App canvas background" },
      { name: "--ui-surface", value: "#ffffff", desc: "Elevated surface background" },
      { name: "--ui-fg", value: "#333333", desc: "Primary foreground text" },
      { name: "--ui-fg-light", value: "#7b7b8b", desc: "Muted foreground text" },
      { name: "--ui-border", value: "#d1d5db", desc: "Default border color" },
    ],
  },
  {
    title: "Semantic",
    isColor: true,
    tokens: [
      { name: "--ui-info", value: "#2563eb", desc: "Informational state" },
      { name: "--ui-success", value: "#10b981", desc: "Success state" },
      { name: "--ui-warning", value: "#eab308", desc: "Warning state" },
      { name: "--ui-danger", value: "#dc2626", desc: "Danger / destructive state" },
      { name: "--ui-neutral", value: "#64748b", desc: "Neutral state" },
    ],
  },
  {
    title: "Typography",
    tokens: [
      {
        name: "--ui-font",
        value: '"Rubik Variable", system-ui, sans-serif',
        desc: "Default library font stack",
      },
      {
        name: "--ui-font-xs / sm / md / lg / xl",
        value: "0.75rem – 1.25rem",
        desc: "Font size scale",
      },
    ],
  },
  {
    title: "Shape & Motion",
    tokens: [
      { name: "--ui-radius-sm", value: "4px", desc: "Small corner radius" },
      { name: "--ui-radius-md", value: "8px", desc: "Default control corner radius" },
      { name: "--ui-radius-lg", value: "12px", desc: "Card and panel corner radius" },
      { name: "--ui-radius-full", value: "9999px", desc: "Pill and circular shapes" },
      {
        name: "--ui-transition",
        value: "0.2s ease-in-out",
        desc: "Default interactive transition",
      },
    ],
  },
  {
    title: "Layering (z-index)",
    tokens: [
      { name: "--ui-z-dropdown", value: "100", desc: "Dropdowns and inline menus" },
      { name: "--ui-z-sticky", value: "200", desc: "Sticky navbar layer" },
      { name: "--ui-z-overlay", value: "900", desc: "Backdrop overlay layer" },
      { name: "--ui-z-modal", value: "1000", desc: "Modal and drawer dialogs" },
      { name: "--ui-z-popover", value: "1100", desc: "Anchored popovers and pickers" },
      { name: "--ui-z-toast", value: "1200", desc: "Alert toast notifications" },
      { name: "--ui-z-tooltip", value: "1300", desc: "Tooltips above overlays" },
    ],
  },
];

export function TokenSwatches() {
  return (
    <Stack gap="lg" className={styles.root}>
      {TOKEN_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className={styles.heading}>{group.title}</h3>
          <div className={styles.list}>
            {group.tokens.map((token) => (
              <div key={token.name} className={styles.row}>
                {group.isColor ? (
                  <ColourSwatch colour={token.value} size="md" ariaLabel={token.name} />
                ) : null}
                <div className={styles.meta}>
                  <Stack direction="row" align="center" gap="sm" wrap>
                    <code className={styles.name}>{token.name}</code>
                    <span className={styles.value}>{token.value}</span>
                  </Stack>
                  <div className={styles.desc}>{token.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </Stack>
  );
}
