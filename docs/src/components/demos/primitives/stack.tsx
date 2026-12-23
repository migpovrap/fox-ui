"use client";

import React from "react";
import { Stack } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "stack",
  title: "Stack",
  controls: [
    {
      name: "direction",
      label: "Direction",
      type: "select",
      options: ["row", "column"],
      defaultValue: "row",
    },
    {
      name: "gap",
      label: "Gap",
      type: "select",
      options: ["none", "sm", "md", "lg"],
      defaultValue: "md",
    },
    {
      name: "align",
      label: "Align",
      type: "select",
      options: ["start", "center", "end", "stretch"],
      defaultValue: "center",
    },
    { name: "wrap", label: "Wrap", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <Stack
      direction={props.direction as "row" | "column"}
      gap={props.gap as "none" | "sm" | "md" | "lg"}
      align={props.align as "start" | "center" | "end" | "stretch"}
      wrap={Boolean(props.wrap)}>
      {["var(--ui-primary)", "var(--ui-secondary)", "var(--ui-info)", "var(--ui-success)"].map(
        (bg) => (
          <div key={bg} style={{ background: bg, width: 52, height: 52, borderRadius: 8 }} />
        )
      )}
    </Stack>
  ),
  formatCode: (props) =>
    `import { Stack } from "@migpovrap/fox-ui";\n\n<Stack direction="${props.direction}" gap="${props.gap}" align="${props.align}"${
      props.wrap ? " wrap" : ""
    }>\n  <div />\n  <div />\n  <div />\n</Stack>`,
};
