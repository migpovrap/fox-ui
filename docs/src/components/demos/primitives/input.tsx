"use client";

import React from "react";
import { Input } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "input",
  title: "Input",
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Email address" },
    { name: "placeholder", label: "Placeholder", type: "text", defaultValue: "you@example.com" },
    {
      name: "helperText",
      label: "Helper Text",
      type: "text",
      defaultValue: "We will never share your email.",
    },
    { name: "error", label: "Error Message", type: "text", defaultValue: "" },
    { name: "required", label: "Required", type: "boolean", defaultValue: false },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <Input
        label={String(props.label)}
        placeholder={String(props.placeholder)}
        helperText={props.helperText ? String(props.helperText) : undefined}
        error={props.error ? String(props.error) : undefined}
        {...(props.required
          ? { required: true, requiredMessage: "This field is required" }
          : { required: false })}
        disabled={Boolean(props.disabled)}
      />
    </div>
  ),
  formatCode: (props) =>
    `import { Input } from "@migpovrap/fox-ui";\n\n<Input label="${props.label}" placeholder="${props.placeholder}"${
      props.helperText ? ` helperText="${props.helperText}"` : ""
    }${props.error ? ` error="${props.error}"` : ""}${props.required ? ' required requiredMessage="Required"' : ""}${
      props.disabled ? " disabled" : ""
    } />`,
};
