"use client";

import React from "react";
import { Checkbox } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "checkbox",
  title: "Checkbox",
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Accept terms and conditions" },
    { name: "indeterminate", label: "Indeterminate", type: "boolean", defaultValue: false },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <Checkbox
      label={String(props.label)}
      indeterminate={Boolean(props.indeterminate)}
      disabled={Boolean(props.disabled)}
      defaultChecked
    />
  ),
  formatCode: (props) =>
    `import { Checkbox } from "@migpovrap/fox-ui";\n\n<Checkbox label="${props.label}"${
      props.indeterminate ? " indeterminate" : ""
    }${props.disabled ? " disabled" : ""} />`,
};
