"use client";

import React from "react";
import { CopyButton } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "copybutton",
  title: "CopyButton",
  controls: [
    {
      name: "mode",
      label: "Mode",
      type: "select",
      options: [
        { value: "field", label: "CopyButton.Field" },
        { value: "button", label: "CopyButton" },
      ],
      defaultValue: "field",
    },
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["ghost", "outline", "solid"],
      defaultValue: "ghost",
    },
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    {
      name: "shape",
      label: "Shape",
      type: "select",
      options: ["pill", "default"],
      defaultValue: "pill",
    },
    { name: "prefix", label: "Prefix", type: "text", defaultValue: "$" },
    {
      name: "value",
      label: "Text to Copy",
      type: "text",
      defaultValue: "pnpm add @migpovrap/fox-ui",
    },
  ],
  render: (props) =>
    props.mode === "button" ? (
      <CopyButton
        value={String(props.value || "pnpm add @migpovrap/fox-ui")}
        copyLabel="Copy command"
        variant={props.variant as "ghost" | "outline" | "solid"}
        size={props.size as "sm" | "md" | "lg"}
        shape={props.shape as "pill" | "default"}
      />
    ) : (
      <CopyButton.Field
        value={String(props.value || "pnpm add @migpovrap/fox-ui")}
        prefix={props.prefix ? String(props.prefix) : undefined}
        copyLabel="Copy command"
        variant={props.variant as "ghost" | "outline" | "solid"}
        size={props.size as "sm" | "md" | "lg"}
        shape={props.shape as "pill" | "default"}
      />
    ),
  formatCode: (props) =>
    props.mode === "button"
      ? `import { CopyButton } from "@migpovrap/fox-ui";\n\n<CopyButton\n  value="${props.value}"\n  copyLabel="Copy"\n  variant="${props.variant}"\n  size="${props.size}"\n  shape="${props.shape}"\n/>`
      : `import { CopyButton } from "@migpovrap/fox-ui";\n\n<CopyButton.Field\n  value="${props.value}"${
          props.prefix ? `\n  prefix="${props.prefix}"` : ""
        }\n  copyLabel="Copy"\n  variant="${props.variant}"\n  size="${props.size}"\n  shape="${props.shape}"\n/>`,
};
