"use client";

import { useState } from "react";
import { Select } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function SelectPreview({ disabled }: { disabled: boolean }) {
  const [value, setValue] = useState("pro");
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <Select
        label="Plan"
        value={value}
        onChange={setValue}
        disabled={disabled}
        closeLabel="Close"
        options={[
          { value: "free", label: "Starter" },
          { value: "pro", label: "Pro" },
          { value: "team", label: "Enterprise" },
        ]}
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "select",
  title: "Select",
  controls: [{ name: "disabled", label: "Disabled", type: "boolean", defaultValue: false }],
  render: (props) => <SelectPreview disabled={Boolean(props.disabled)} />,
  formatCode: (props) =>
    `import { Select } from "@migpovrap/fox-ui";\n\n<Select label="Plan" value={value} onChange={setValue} options={options}${
      props.disabled ? " disabled" : ""
    } closeLabel="Close" />`,
};
