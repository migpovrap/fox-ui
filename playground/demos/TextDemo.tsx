import { Badge, Stack, Text } from "@miguelraposo/fox-ui";
import { DemoCard } from "../components/DemoCard";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";

const TEXT_SIZES = [
  {
    size: "sm" as const,
    token: "--ui-font-sm (0.875rem / 14px)",
    sample: "Small body copy for captions, helper text, and dense table cells.",
  },
  {
    size: "md" as const,
    token: "--ui-font-md (1rem / 16px, default)",
    sample: "Medium body copy for standard paragraphs, descriptions, and dialogs.",
  },
  {
    size: "lg" as const,
    token: "--ui-font-lg (1.125rem / 18px)",
    sample: "Large body copy for lead paragraphs and featured callouts.",
  },
];

const TEXT_VARIANTS = [
  {
    variant: "default" as const,
    token: "--ui-fg",
    sample: "Default foreground text used for primary reading content and labels.",
  },
  {
    variant: "muted" as const,
    token: "--ui-fg-light",
    sample: "Muted secondary text used for subtitles, hints, and metadata.",
  },
];

export default function TextDemo() {
  return (
    <Stack gap="lg">
      <PageHeader
        title="Text"
        description="Typography primitive for body copy with semantic size and colour variants."
      />

      <DemoCard
        title="Sizes"
        description="Three typographic scales mapped to --ui-font-sm, --ui-font-md, and --ui-font-lg."
        code={`<Text size="sm">Small helper text</Text>\n<Text size="md">Default body text</Text>\n<Text size="lg">Large lead text</Text>`}>
        <Stack gap="md">
          {TEXT_SIZES.map(({ size, token, sample }) => (
            <Stack key={size} direction="row" gap="md" align="center" wrap>
              <Badge variant="outline" size="sm">
                {size}
              </Badge>
              <Text size={size} style={{ margin: 0 }}>
                {sample}
              </Text>
              <Text size="sm" variant="muted" style={{ margin: 0 }}>
                <code>{token}</code>
              </Text>
            </Stack>
          ))}
        </Stack>
      </DemoCard>

      <DemoCard
        title="Variants"
        description="Default (--ui-fg) and muted (--ui-fg-light) text tones."
        code={`<Text variant="default">Primary body copy</Text>\n<Text variant="muted">Secondary supporting text</Text>`}>
        <Stack gap="md">
          {TEXT_VARIANTS.map(({ variant, token, sample }) => (
            <Stack key={variant} direction="row" gap="md" align="center" wrap>
              <Badge variant={variant === "default" ? "primary" : "neutral"} size="sm">
                {variant}
              </Badge>
              <Text variant={variant} style={{ margin: 0 }}>
                {sample}
              </Text>
              <Text size="sm" variant="muted" style={{ margin: 0 }}>
                <code>{token}</code>
              </Text>
            </Stack>
          ))}
        </Stack>
      </DemoCard>

      <PropsTable
        props={[
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            defaultValue: '"md"',
            description: "Font size scale token",
          },
          {
            name: "variant",
            type: '"default" | "muted"',
            defaultValue: '"default"',
            description: "Foreground colour tone",
          },
        ]}
      />
    </Stack>
  );
}
