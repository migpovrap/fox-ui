"use client";

import { useState } from "react";
import { MultiSelect } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function MultiSelectPreview({ multiSelect }: { multiSelect: boolean }) {
  const items = [
    { id: "react", label: "React 19" },
    { id: "ts", label: "TypeScript" },
    { id: "css", label: "CSS Modules" },
    { id: "next", label: "Next.js" },
  ];
  const [selected, setSelected] = useState<string[]>(["react", "ts"]);
  return (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <MultiSelect
        items={items}
        selectedItems={selected}
        onChange={setSelected}
        multiSelect={multiSelect}
        placeholder="Select technologies..."
        label="Stack"
        labels={{
          clearSearch: "Clear",
          closeLabel: "Close",
          toggleOptions: "Toggle options",
          empty: "No options found",
        }}
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "multiselect",
  title: "MultiSelect",
  controls: [{ name: "multiSelect", label: "Multi-Select", type: "boolean", defaultValue: true }],
  render: (props) => <MultiSelectPreview multiSelect={Boolean(props.multiSelect)} />,
  formatCode: (props) =>
    `import { MultiSelect } from "@migpovrap/fox-ui";\n\n<MultiSelect items={items} selectedItems={selected} onChange={setSelected} multiSelect={${props.multiSelect}} />`,
};
