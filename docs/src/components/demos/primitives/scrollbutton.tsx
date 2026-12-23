"use client";

import React from "react";
import { ScrollButton } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "scrollbutton",
  title: "ScrollButton",
  controls: [
    {
      name: "color",
      label: "Color",
      type: "select",
      options: ["primary", "neutral"],
      defaultValue: "primary",
    },
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
  ],
  render: (props) => (
    <ScrollButton
      ariaLabel="Scroll down"
      color={props.color as "primary" | "neutral"}
      size={props.size as "sm" | "md" | "lg"}
    />
  ),
  formatCode: (props) =>
    `import { ScrollButton } from "@migpovrap/fox-ui";\n\n<ScrollButton targetId="section" ariaLabel="Scroll down" color="${props.color}" size="${props.size}" />`,
};
