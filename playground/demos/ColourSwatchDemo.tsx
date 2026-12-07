import { useState } from "react";
import { ColourSwatch, Stack, Text } from "@miguelraposo/fox-ui";
import { DemoCard } from "../components/DemoCard";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";

const SWATCH_COLOURS = ["#ea580c", "#27272a", "#2563eb", "#10b981", "#eab308", "#dc2626"];

export default function ColourSwatchDemo() {
  const [selected, setSelected] = useState(SWATCH_COLOURS[0]);

  return (
    <Stack gap="lg">
      <PageHeader
        title="ColourSwatch"
        description="Interactive or decorative circular colour swatch."
      />

      <DemoCard
        title="Selectable Swatches"
        description="Renders as a button when onClick is provided, or a span[role=img] otherwise."
        code={`<ColourSwatch colour="#ea580c" active={selected === "#ea580c"} onClick={() => setSelected("#ea580c")} />`}>
        <Stack gap="md">
          <Stack direction="row" gap="sm" align="center" wrap>
            {SWATCH_COLOURS.map((colour) => (
              <ColourSwatch
                key={colour}
                colour={colour}
                active={selected === colour}
                onClick={() => setSelected(colour)}
              />
            ))}
          </Stack>
          <Text size="sm" variant="muted">
            Selected: <code>{selected}</code>
          </Text>
        </Stack>
      </DemoCard>

      <DemoCard title="Sizes (Read-only)" description="sm, md, and lg swatch sizes.">
        <Stack direction="row" gap="md" align="center">
          {(["sm", "md", "lg"] as const).map((size) => (
            <ColourSwatch key={size} colour="#ea580c" size={size} />
          ))}
        </Stack>
      </DemoCard>

      <PropsTable
        props={[
          { name: "colour", type: "string", required: true, description: "CSS colour value" },
          {
            name: "active",
            type: "boolean",
            defaultValue: "false",
            description: "Highlights active swatch",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            defaultValue: '"md"',
            description: "Swatch diameter",
          },
          { name: "onClick", type: "() => void", description: "Makes the swatch interactive" },
        ]}
      />
    </Stack>
  );
}
