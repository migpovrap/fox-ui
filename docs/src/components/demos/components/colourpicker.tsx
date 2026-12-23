"use client";

import { useState } from "react";
import { ColourPicker } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function ColourPickerPreview() {
  const [color, setColor] = useState("#ea580c");
  return (
    <ColourPicker
      value={color}
      onChange={setColor}
      labels={{
        hue: "Hue",
        hex: "Hex colour",
      }}
    />
  );
}

export const demo: PlaygroundEntry = {
  id: "colourpicker",
  title: "ColourPicker",
  controls: [],
  render: () => <ColourPickerPreview />,
  formatCode: () =>
    `import { ColourPicker } from "@migpovrap/fox-ui";\n\n<ColourPicker value={color} onChange={setColor} labels={labels} />`,
};
