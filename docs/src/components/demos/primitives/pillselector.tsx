"use client";

import React, { useState } from "react";
import { PillSelector } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function PillSelectorPreview({ size, fullWidth }: { size: "sm" | "md"; fullWidth: boolean }) {
  const [value, setValue] = useState("overview");
  return (
    <PillSelector
      size={size}
      fullWidth={fullWidth}
      value={value}
      onChange={setValue}
      options={[
        { id: "overview", label: "Overview" },
        { id: "analytics", label: "Analytics" },
        { id: "settings", label: "Settings" },
      ]}
    />
  );
}

export const demo: PlaygroundEntry = {
  id: "pillselector",
  title: "PillSelector",
  controls: [
    { name: "size", label: "Size", type: "select", options: ["sm", "md"], defaultValue: "md" },
    { name: "fullWidth", label: "Full Width", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <PillSelectorPreview size={props.size as "sm" | "md"} fullWidth={Boolean(props.fullWidth)} />
  ),
  formatCode: (props) =>
    `import { PillSelector } from "@migpovrap/fox-ui";\n\n<PillSelector\n  size="${props.size}"${
      props.fullWidth ? "\n  fullWidth" : ""
    }\n  options={[\n    { id: "overview", label: "Overview" },\n    { id: "analytics", label: "Analytics" },\n  ]}\n/>`,
};
