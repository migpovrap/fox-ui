"use client";

import React from "react";
import { Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "text",
  title: "Text",
  controls: [
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["default", "muted"],
      defaultValue: "default",
    },
    {
      name: "content",
      label: "Content",
      type: "text",
      defaultValue: "Body copy built with Fox UI typography tokens.",
    },
  ],
  render: (props) => (
    <Text
      size={props.size as "sm" | "md" | "lg"}
      variant={props.variant as "default" | "muted"}
      style={{ margin: 0 }}>
      {String(props.content)}
    </Text>
  ),
  formatCode: (props) =>
    `import { Text } from "@migpovrap/fox-ui";\n\n<Text size="${props.size}" variant="${props.variant}">${props.content}</Text>`,
};
