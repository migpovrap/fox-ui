"use client";

import { useState } from "react";
import { Button, DateInput, InputDialog, Text } from "@migpovrap/fox-ui";
import { enUS } from "date-fns/locale";
import { format, parse } from "date-fns";
import type { PlaygroundEntry } from "@/components/demos/types";

function InputDialogPreview({
  title,
  label,
  mode,
}: {
  title: string;
  label: string;
  mode: "text" | "date";
}) {
  const [open, setOpen] = useState(false);
  const [lastValue, setLastValue] = useState<string | null>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <Button onClick={() => setOpen(true)}>
        {mode === "date" ? "Pick a Date" : "Open Input Dialog"}
      </Button>
      {lastValue !== null && <Text size="sm">Submitted: {lastValue}</Text>}
      <InputDialog
        open={open}
        title={title}
        label={label}
        placeholder="Enter value..."
        confirmLabel="Save"
        cancelLabel="Cancel"
        closeLabel="Close"
        renderControl={
          mode === "date"
            ? ({ value, onChange }) => (
                <DateInput
                  value={value ? parse(value, "yyyy-MM-dd", new Date(0)) : undefined}
                  onChange={(date) => onChange(date ? format(date, "yyyy-MM-dd") : "")}
                  placeholder="DD/MM/YYYY"
                  locale={enUS}
                  mobileDrawerTitle="Select Date"
                  closeLabel="Close"
                />
              )
            : undefined
        }
        onConfirm={(val) => {
          setLastValue(val);
          setOpen(false);
        }}
        onCancel={() => setOpen(false)}
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "inputdialog",
  title: "InputDialog",
  controls: [
    {
      name: "mode",
      label: "Control",
      type: "select",
      options: [
        { value: "text", label: "Text Input" },
        { value: "date", label: "DateInput Slot" },
      ],
      defaultValue: "text",
    },
    { name: "title", label: "Title", type: "text", defaultValue: "Rename Project" },
    { name: "label", label: "Input Label", type: "text", defaultValue: "Project Name" },
  ],
  render: (props) => (
    <InputDialogPreview
      mode={(props.mode as "text" | "date") ?? "text"}
      title={String(props.title)}
      label={String(props.label)}
    />
  ),
  formatCode: (props) =>
    props.mode === "date"
      ? `import { InputDialog, DateInput } from "@migpovrap/fox-ui";\nimport { enUS } from "date-fns/locale";\n\n<InputDialog\n  open={open}\n  title="${props.title}"\n  label="${props.label}"\n  confirmLabel="Save"\n  cancelLabel="Cancel"\n  closeLabel="Close"\n  renderControl={({ value, onChange }) => (\n    <DateInput value={value} onChange={onChange} locale={enUS} mobileDrawerTitle="Select Date" closeLabel="Close" />\n  )}\n  onConfirm={onConfirm}\n  onCancel={onCancel}\n/>`
      : `import { InputDialog } from "@migpovrap/fox-ui";\n\n<InputDialog open={open} title="${props.title}" label="${props.label}" confirmLabel="Save" cancelLabel="Cancel" closeLabel="Close" onConfirm={onConfirm} onCancel={onCancel} />`,
};
