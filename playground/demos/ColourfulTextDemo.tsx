import { ColourfulText, Stack } from "@miguelraposo/fox-ui";
import { DemoCard } from "../components/DemoCard";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";

export default function ColourfulTextDemo() {
  return (
    <Stack gap="lg">
      <PageHeader
        title="ColourfulText"
        description="Splits text into grapheme chunks or characters across a configurable colour palette."
      />

      <DemoCard
        title="Default & Custom Palettes"
        code={`<ColourfulText text="Fox UI Design System" />\n<ColourfulText text="Custom Palette" colours={["#2f5fe3", "#0891b2", "#10b981"]} chunk={false} />`}>
        <Stack gap="md">
          <ColourfulText text="Fox UI Design System" />
          <ColourfulText
            as="h2"
            text="Custom Character Palette"
            colours={["#2f5fe3", "#0891b2", "#10b981", "#f59e0b"]}
            chunk={false}
          />
        </Stack>
      </DemoCard>

      <PropsTable
        props={[
          { name: "text", type: "string", required: true, description: "Text to colourize" },
          {
            name: "colours",
            type: "string[]",
            defaultValue: '["var(--ui-primary)", "var(--ui-secondary)"]',
            description: "Colour palette applied to chunks or characters",
          },
          {
            name: "chunk",
            type: "boolean",
            defaultValue: "true",
            description: "Split by chunks vs individual graphemes",
          },
          {
            name: "as",
            type: "ElementType",
            defaultValue: '"h1"',
            description: "Rendered wrapper element",
          },
        ]}
      />
    </Stack>
  );
}
