"use client";

import React from "react";
import { Button } from "@migpovrap/fox-ui";
import { FiPlus } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

const ICON_SIZES = { xs: 14, sm: 16, md: 18, lg: 20 } as const;

export const demo: PlaygroundEntry = {
  id: "button",
  title: "Button",
  controls: [
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["solid", "outline", "ghost"],
      defaultValue: "solid",
    },
    {
      name: "color",
      label: "Color",
      type: "select",
      options: ["primary", "neutral", "danger"],
      defaultValue: "primary",
    },
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["xs", "sm", "md", "lg"],
      defaultValue: "md",
    },
    {
      name: "shape",
      label: "Shape",
      type: "select",
      options: ["default", "pill"],
      defaultValue: "default",
    },
    {
      name: "content",
      label: "Content",
      type: "select",
      options: [
        { value: "text", label: "Text" },
        { value: "icon-text", label: "Icon + Text" },
        { value: "icon", label: "Icon" },
      ],
      defaultValue: "text",
    },
    { name: "loading", label: "Loading", type: "boolean", defaultValue: false },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
    { name: "label", label: "Label", type: "text", defaultValue: "Continue" },
  ],
  render: (props) => {
    const size = props.size as "xs" | "sm" | "md" | "lg";
    const content = props.content as "text" | "icon-text" | "icon";
    const label = String(props.label ?? "Continue");
    const isIconOnly = content === "icon";
    const hasIcon = content !== "text";

    return (
      <Button
        variant={props.variant as "solid" | "outline" | "ghost"}
        color={props.color as "primary" | "neutral" | "danger"}
        size={size}
        shape={props.shape as "default" | "pill"}
        icon={isIconOnly}
        aria-label={isIconOnly ? label : undefined}
        loading={Boolean(props.loading)}
        disabled={Boolean(props.disabled)}>
        {hasIcon && <FiPlus size={ICON_SIZES[size]} />}
        {!isIconOnly && label}
      </Button>
    );
  },
  formatCode: (props) => {
    const size = props.size as "xs" | "sm" | "md" | "lg";
    const content = props.content as "text" | "icon-text" | "icon";
    const label = String(props.label ?? "Continue");
    const isIconOnly = content === "icon";
    const hasIcon = content !== "text";
    const iconTag = `<FiPlus size={${ICON_SIZES[size]}} />`;

    const attrs = [
      `variant="${props.variant}"`,
      `color="${props.color}"`,
      size !== "md" ? `size="${size}"` : null,
      props.shape !== "default" ? `shape="${props.shape}"` : null,
      isIconOnly ? `icon aria-label="${label}"` : null,
      props.loading ? "loading" : null,
      props.disabled ? "disabled" : null,
    ]
      .filter(Boolean)
      .join(" ");

    const imports = hasIcon
      ? `import { Button } from "@migpovrap/fox-ui";\nimport { FiPlus } from "react-icons/fi";`
      : `import { Button } from "@migpovrap/fox-ui";`;

    const body =
      content === "icon"
        ? `  ${iconTag}`
        : content === "icon-text"
          ? `  ${iconTag}\n  ${label}`
          : `  ${label}`;

    return `${imports}\n\n<Button ${attrs}>\n${body}\n</Button>`;
  },
};
