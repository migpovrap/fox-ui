"use client";

import React, { useState } from "react";
import { TimePicker } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function TimePickerPreview({
  format,
  range,
  minuteStep,
}: {
  format: "12h" | "24h";
  range: boolean;
  minuteStep: number;
}) {
  const [time, setTime] = useState("09:30");
  const [timeRange, setTimeRange] = useState<{ start: string; end: string }>({
    start: "09:00",
    end: "17:00",
  });
  const labels = {
    hours: "Hour",
    minutes: "Minute",
    period: "Period",
    start: "From",
    end: "To",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      {range ? (
        <TimePicker
          range
          format={format}
          minuteStep={minuteStep}
          value={timeRange}
          onChange={setTimeRange}
          labels={labels}
        />
      ) : (
        <TimePicker
          format={format}
          minuteStep={minuteStep}
          value={time}
          onChange={setTime}
          labels={labels}
        />
      )}
      <span style={{ fontSize: 13, color: "var(--ui-fg-light)" }}>
        Selected:{" "}
        <strong style={{ color: "var(--ui-fg)" }}>
          {range ? `${timeRange.start} – ${timeRange.end}` : time}
        </strong>
      </span>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "timepicker",
  title: "TimePicker",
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
    {
      name: "minuteStep",
      label: "Minute Step",
      type: "select",
      options: [
        { value: "5", label: "5 min" },
        { value: "10", label: "10 min" },
        { value: "15", label: "15 min" },
        { value: "30", label: "30 min" },
      ],
      defaultValue: "5",
    },
    { name: "range", label: "Range Mode", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <TimePickerPreview
      format={props.format as "12h" | "24h"}
      range={Boolean(props.range)}
      minuteStep={Number(props.minuteStep || 5)}
    />
  ),
  formatCode: (props) =>
    `import { TimePicker } from "@migpovrap/fox-ui";\n\n<TimePicker format="${props.format}" minuteStep={${props.minuteStep}}${
      props.range ? " range" : ""
    } value={value} onChange={setValue} labels={labels} />`,
};
