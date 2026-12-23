"use client";

import React from "react";
import { Button, Tooltip } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "tooltip",
  title: "Tooltip",
  controls: [
    {
      name: "position",
      label: "Position",
      type: "select",
      options: ["top", "bottom", "left", "right"],
      defaultValue: "top",
    },
    { name: "content", label: "Tooltip Text", type: "text", defaultValue: "Helpful context" },
  ],
  render: (props) => (
    <Tooltip
      content={String(props.content)}
      position={props.position as "top" | "bottom" | "left" | "right"}>
      <Button variant="outline" color="neutral">
        Hover or focus me
      </Button>
    </Tooltip>
  ),
  formatCode: (props) =>
    `import { Tooltip, Button } from "@migpovrap/fox-ui";\n\n<Tooltip content="${props.content}" position="${props.position}">\n  <Button variant="outline">Hover me</Button>\n</Tooltip>`,
};
