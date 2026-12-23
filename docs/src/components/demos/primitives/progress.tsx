"use client";

import React from "react";
import { Progress } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "progress",
  title: "Progress",
  controls: [
    { name: "value", label: "Value", type: "number", defaultValue: 64, min: 0, max: 100 },
    { name: "showValue", label: "Show Value", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <Progress value={Number(props.value)} max={100} showValue={Boolean(props.showValue)} />
    </div>
  ),
  formatCode: (props) =>
    `import { Progress } from "@migpovrap/fox-ui";\n\n<Progress value={${props.value}} max={100}${
      props.showValue ? " showValue" : ""
    } />`,
};
