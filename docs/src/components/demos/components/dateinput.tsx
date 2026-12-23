"use client";

import { useState } from "react";
import { DateInput } from "@migpovrap/fox-ui";
import { enUS } from "date-fns/locale";
import type { PlaygroundEntry } from "@/components/demos/types";

function DateInputPreview({ inline, disabled }: { inline: boolean; disabled: boolean }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <DateInput
        value={date}
        onChange={setDate}
        inline={inline}
        disabled={disabled}
        locale={enUS}
        placeholder="Pick a date"
        mobileDrawerTitle="Select date"
        closeLabel="Close"
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "dateinput",
  title: "DateInput",
  controls: [
    { name: "inline", label: "Inline Calendar", type: "boolean", defaultValue: false },
    { name: "disabled", label: "Disabled", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <DateInputPreview inline={Boolean(props.inline)} disabled={Boolean(props.disabled)} />
  ),
  formatCode: (props) =>
    `import { DateInput } from "@migpovrap/fox-ui";\nimport { enUS } from "date-fns/locale";\n\n<DateInput value={date} onChange={setDate} locale={enUS}${
      props.inline ? " inline" : ""
    }${props.disabled ? " disabled" : ""} mobileDrawerTitle="Select date" closeLabel="Close" />`,
};
