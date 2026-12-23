"use client";

import React from "react";
import { Badge } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "badge",
  title: "Badge",
  controls: [
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["primary", "secondary", "info", "success", "warning", "danger", "neutral"],
      defaultValue: "primary",
    },
    { name: "size", label: "Size", type: "select", options: ["sm", "md"], defaultValue: "md" },
    { name: "removable", label: "Removable", type: "boolean", defaultValue: false },
    { name: "label", label: "Label", type: "text", defaultValue: "New Release" },
  ],
  render: (props) =>
    props.removable ? (
      <Badge
        variant={props.variant as "primary"}
        size={props.size as "sm" | "md"}
        removable
        removeLabel="Remove badge"
        onRemove={() => {}}>
        {String(props.label)}
      </Badge>
    ) : (
      <Badge variant={props.variant as "primary"} size={props.size as "sm" | "md"}>
        {String(props.label)}
      </Badge>
    ),
  formatCode: (props) =>
    `import { Badge } from "@migpovrap/fox-ui";\n\n<Badge variant="${props.variant}" size="${props.size}"${
      props.removable ? ' removable removeLabel="Remove"' : ""
    }>\n  ${props.label}\n</Badge>`,
};
