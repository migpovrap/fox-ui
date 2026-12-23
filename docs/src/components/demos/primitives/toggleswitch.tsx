"use client";

import React, { useState } from "react";
import { ToggleSwitch } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function ToggleSwitchPreview({ size, disabled }: { size: "sm" | "md"; disabled: boolean }) {
  const [checked, setChecked] = useState(true);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <ToggleSwitch checked={checked} onChange={setChecked} size={size} disabled={disabled} />
      <span style={{ fontSize: 13, color: "var(--ui-fg-light)" }}>
        {checked ? "Enabled" : "Disabled"}
      </span>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "toggleswitch",
  title: "ToggleSwitch",
  controls: [
    { name: "size", label: "Size", type: "select", options: ["sm", "md"], defaultValue: "md" },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <ToggleSwitchPreview size={props.size as "sm" | "md"} disabled={Boolean(props.disabled)} />
  ),
  formatCode: (props) =>
    `import { ToggleSwitch } from "@migpovrap/fox-ui";\n\n<ToggleSwitch checked={checked} onChange={setChecked} size="${props.size}"${
      props.disabled ? " disabled" : ""
    } />`,
};
