"use client";

import React from "react";
import { Button, Divider, Stack } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "divider",
  title: "Divider",
  controls: [
    {
      name: "orientation",
      label: "Orientation",
      type: "select",
      options: ["horizontal", "vertical"],
      defaultValue: "horizontal",
    },
    { name: "label", label: "Label", type: "text", defaultValue: "OR" },
  ],
  render: (props) =>
    props.orientation === "vertical" ? (
      <Stack direction="row" gap="md" align="center" style={{ height: 28 }}>
        <span>Home</span>
        <Divider orientation="vertical" label={props.label ? String(props.label) : undefined} />
        <span>Projects</span>
        <Divider orientation="vertical" />
        <span>Settings</span>
      </Stack>
    ) : (
      <Stack gap="md" style={{ width: "100%", maxWidth: 400 }}>
        <Button variant="solid" color="primary" fullWidth>
          Continue with SSO
        </Button>
        <Divider orientation="horizontal" label={props.label ? String(props.label) : undefined} />
        <Button variant="outline" color="primary" fullWidth>
          Sign in with Email and Password
        </Button>
      </Stack>
    ),
  formatCode: (props) =>
    `import { Divider } from "@migpovrap/fox-ui";\n\n<Divider orientation="${props.orientation}"${
      props.label ? ` label="${props.label}"` : ""
    } />`,
};
