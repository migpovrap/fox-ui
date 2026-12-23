"use client";

import React from "react";
import { Textarea } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "textarea",
  title: "Textarea",
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Notes" },
    {
      name: "placeholder",
      label: "Placeholder",
      type: "text",
      defaultValue: "Write a short description...",
    },
    {
      name: "resize",
      label: "Resize",
      type: "select",
      options: ["none", "vertical", "both"],
      defaultValue: "vertical",
    },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Textarea
        label={String(props.label)}
        placeholder={String(props.placeholder)}
        resize={props.resize as "none" | "vertical" | "both"}
        disabled={Boolean(props.disabled)}
        rows={3}
      />
    </div>
  ),
  formatCode: (props) =>
    `import { Textarea } from "@migpovrap/fox-ui";\n\n<Textarea label="${props.label}" placeholder="${props.placeholder}" resize="${props.resize}"${
      props.disabled ? " disabled" : ""
    } />`,
};
