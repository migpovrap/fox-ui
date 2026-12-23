"use client";

import { useState } from "react";
import { HourInput } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function HourInputPreview({ format, range }: { format: "12h" | "24h"; range: boolean }) {
  const [val, setVal] = useState("09:30");
  const [rangeVal, setRangeVal] = useState<{ start: string; end: string }>({
    start: "09:00",
    end: "17:00",
  });
  const labels = { hours: "Hour", minutes: "Minute", period: "Period", start: "From", end: "To" };
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      {range ? (
        <HourInput
          range
          format={format}
          value={rangeVal}
          onChange={setRangeVal}
          mobileDrawerTitle="Select time range"
          closeLabel="Close"
          timePickerLabels={labels}
        />
      ) : (
        <HourInput
          format={format}
          value={val}
          onChange={setVal}
          mobileDrawerTitle="Select time"
          closeLabel="Close"
          timePickerLabels={labels}
        />
      )}
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "hourinput",
  title: "HourInput",
  controls: [
    {
      name: "format",
      label: "Format",
      type: "select",
      options: [
        { value: "24h", label: "24-hour" },
        { value: "12h", label: "12-hour" },
      ],
      defaultValue: "24h",
    },
    { name: "range", label: "Range Mode", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <HourInputPreview format={props.format as "12h" | "24h"} range={Boolean(props.range)} />
  ),
  formatCode: (props) =>
    `import { HourInput } from "@migpovrap/fox-ui";\n\n<HourInput format="${props.format}"${
      props.range ? " range" : ""
    } value={value} onChange={setValue} mobileDrawerTitle="Select time" closeLabel="Close" timePickerLabels={labels} />`,
};
