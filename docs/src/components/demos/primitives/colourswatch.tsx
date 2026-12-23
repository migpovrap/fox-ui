"use client";

import React, { useState } from "react";
import { ColourSwatch } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

const SWATCH_PALETTE = ["#ea580c", "#27272a", "#2563eb", "#10b981", "#eab308", "#dc2626"];

function ColourSwatchPreview({
  colour,
  size,
  active,
}: {
  colour: string;
  size: "sm" | "md" | "lg";
  active: boolean;
}) {
  const [selected, setSelected] = useState(colour);
  const palette = SWATCH_PALETTE.includes(colour) ? SWATCH_PALETTE : [colour, ...SWATCH_PALETTE];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
        {palette.map((hex) => (
          <ColourSwatch
            key={hex}
            colour={hex}
            size={size}
            active={active && selected.toLowerCase() === hex.toLowerCase()}
            ariaLabel={`Select ${hex}`}
            onClick={() => setSelected(hex)}
          />
        ))}
      </div>
      <div style={{ fontSize: 12, color: "var(--ui-fg-light)" }}>
        Selected: <code style={{ color: "var(--ui-fg)", fontWeight: 600 }}>{selected}</code>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ui-fg-light)" }}>Sizes</span>
        <ColourSwatch colour={selected} size="sm" ariaLabel="Small swatch" />
        <ColourSwatch colour={selected} size="md" ariaLabel="Medium swatch" />
        <ColourSwatch colour={selected} size="lg" ariaLabel="Large swatch" />
      </div>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "colourswatch",
  title: "ColourSwatch",
  controls: [
    { name: "colour", label: "Colour", type: "color", defaultValue: "#ea580c" },
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    { name: "active", label: "Active", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <ColourSwatchPreview
      colour={String(props.colour)}
      size={props.size as "sm" | "md" | "lg"}
      active={Boolean(props.active)}
    />
  ),
  formatCode: (props) =>
    `import { ColourSwatch } from "@migpovrap/fox-ui";\n\n<ColourSwatch colour="${props.colour}" size="${props.size}"${
      props.active ? " active" : ""
    } ariaLabel="Selected swatch" />`,
};
