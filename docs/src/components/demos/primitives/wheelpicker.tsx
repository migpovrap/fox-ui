"use client";

import React, { useState } from "react";
import { WheelPicker } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function WheelPickerPreview({ loop }: { loop: boolean }) {
  const [hour, setHour] = useState("09");
  const [minute, setMinute] = useState("30");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <WheelPicker
        separator=":"
        columns={[
          {
            key: "hour",
            options: ["07", "08", "09", "10", "11", "12"].map((value) => ({
              value,
              label: value,
            })),
            value: hour,
            onChange: setHour,
            loop,
            ariaLabel: "Hour",
          },
          {
            key: "minute",
            options: ["00", "15", "30", "45"].map((value) => ({ value, label: value })),
            value: minute,
            onChange: setMinute,
            loop,
            ariaLabel: "Minute",
          },
        ]}
      />
      <span style={{ fontSize: 13, color: "var(--ui-fg-light)" }}>
        Selected:{" "}
        <strong style={{ color: "var(--ui-fg)" }}>
          {hour}:{minute}
        </strong>
      </span>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "wheelpicker",
  title: "WheelPicker",
  controls: [{ name: "loop", label: "Loop Columns", type: "boolean", defaultValue: true }],
  render: (props) => <WheelPickerPreview loop={Boolean(props.loop)} />,
  formatCode: (props) =>
    `import { WheelPicker } from "@migpovrap/fox-ui";\n\n<WheelPicker columns={columns} separator=":" /> // loop=${props.loop}`,
};
