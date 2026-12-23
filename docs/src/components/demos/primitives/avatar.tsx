"use client";

import React from "react";
import { Avatar } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "avatar",
  title: "Avatar",
  controls: [
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    { name: "showFallback", label: "Show Fallback", type: "boolean", defaultValue: false },
    {
      name: "fallback",
      label: "Fallback Initials",
      type: "text",
      defaultValue: "FX",
      maxLength: 2,
    },
  ],
  render: (props) => {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    return (
      <Avatar
        size={props.size as "sm" | "md" | "lg"}
        fallback={String(props.fallback || "FX")}
        image={
          props.showFallback ? undefined : (
            <img
              src={`${basePath}/fox-icon.png`}
              alt="Fox UI"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )
        }
      />
    );
  },
  formatCode: (props) =>
    props.showFallback
      ? `import { Avatar } from "@migpovrap/fox-ui";\n\n<Avatar size="${props.size}" fallback="${props.fallback}" />`
      : `import { Avatar } from "@migpovrap/fox-ui";\n\n<Avatar\n  size="${props.size}"\n  fallback="${props.fallback}"\n  image={<img src="/fox-icon.png" alt="Fox UI" />}\n/>`,
};
