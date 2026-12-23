"use client";

import React from "react";
import { Spinner } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "spinner",
  title: "Spinner",
  controls: [
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg", "xl"],
      defaultValue: "lg",
    },
    {
      name: "color",
      label: "Color",
      type: "select",
      options: ["primary", "secondary", "neutral"],
      defaultValue: "primary",
    },
    {
      name: "state",
      label: "State",
      type: "select",
      options: ["loading", "success", "error"],
      defaultValue: "loading",
    },
    { name: "title", label: "Title", type: "text", defaultValue: "Syncing workspace..." },
  ],
  render: (props) => (
    <Spinner
      size={props.size as "sm" | "md" | "lg" | "xl"}
      color={props.color as "primary" | "secondary" | "neutral"}
      state={props.state as "loading" | "success" | "error"}
      title={props.title ? String(props.title) : undefined}
      label="Loading"
    />
  ),
  formatCode: (props) =>
    `import { Spinner } from "@migpovrap/fox-ui";\n\n<Spinner size="${props.size}" color="${props.color}" state="${props.state}"${
      props.title ? ` title="${props.title}"` : ""
    } label="Loading" />`,
};
