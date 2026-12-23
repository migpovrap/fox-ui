"use client";

import React from "react";
import { Radio, RadioGroup } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "radio",
  title: "Radio & RadioGroup",
  controls: [
    {
      name: "direction",
      label: "Direction",
      type: "select",
      options: ["column", "row"],
      defaultValue: "column",
    },
    { name: "label", label: "Group Label", type: "text", defaultValue: "Notification frequency" },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <RadioGroup
      label={String(props.label)}
      direction={props.direction as "row" | "column"}
      defaultValue="daily"
      disabled={Boolean(props.disabled)}>
      <Radio value="instant" label="Instant" description="Get notified right away" />
      <Radio value="daily" label="Daily Digest" description="One summary per day" />
      <Radio value="weekly" label="Weekly" description="Summary every Monday" />
    </RadioGroup>
  ),
  formatCode: (props) =>
    `import { Radio, RadioGroup } from "@migpovrap/fox-ui";\n\n<RadioGroup label="${props.label}" direction="${props.direction}" defaultValue="daily"${
      props.disabled ? " disabled" : ""
    }>\n  <Radio value="instant" label="Instant" />\n  <Radio value="daily" label="Daily Digest" />\n</RadioGroup>`,
};
