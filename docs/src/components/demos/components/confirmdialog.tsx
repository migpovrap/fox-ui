"use client";

import { useState } from "react";
import { Alert, Button, ConfirmDialog } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function ConfirmDialogPreview({ isDestructive, title }: { isDestructive: boolean; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Confirm Dialog</Button>
      <ConfirmDialog
        open={open}
        title={title}
        message="This action will permanently update the selected resource."
        confirmLabel={isDestructive ? "Delete" : "Confirm"}
        cancelLabel="Cancel"
        closeLabel="Close"
        isDestructive={isDestructive}
        onConfirm={() => {
          setOpen(false);
          Alert.success("Action confirmed", { closeLabel: "Close" });
        }}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}

export const demo: PlaygroundEntry = {
  id: "confirmdialog",
  title: "ConfirmDialog",
  controls: [
    { name: "isDestructive", label: "Destructive", type: "boolean", defaultValue: true },
    { name: "title", label: "Title", type: "text", defaultValue: "Delete workspace?" },
  ],
  render: (props) => (
    <ConfirmDialogPreview
      isDestructive={Boolean(props.isDestructive)}
      title={String(props.title)}
    />
  ),
  formatCode: (props) =>
    `import { ConfirmDialog } from "@migpovrap/fox-ui";\n\n<ConfirmDialog\n  open={open}\n  title="${props.title}"\n  message="Are you sure?"\n  confirmLabel="Confirm"\n  cancelLabel="Cancel"\n  closeLabel="Close"${
      props.isDestructive ? "\n  isDestructive" : ""
    }\n  onConfirm={onConfirm}\n  onCancel={onCancel}\n/>`,
};
