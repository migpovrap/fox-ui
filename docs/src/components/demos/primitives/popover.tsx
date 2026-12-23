"use client";

import React, { useRef, useState } from "react";
import { Button, Popover, Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function PopoverPreview({ align, width }: { align: "start" | "center" | "end"; width: number }) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={anchorRef} variant="outline" onClick={() => setOpen((prev) => !prev)}>
        Toggle Popover
      </Button>
      <Popover
        isOpen={open}
        onClose={() => setOpen(false)}
        anchorRef={anchorRef}
        align={align}
        width={width}
        mobileDrawerTitle="Options"
        closeLabel="Close popover">
        <div style={{ padding: 12 }}>
          <Text size="sm" style={{ margin: 0 }}>
            On desktop this anchors to the button; on mobile it adapts into a bottom drawer.
          </Text>
        </div>
      </Popover>
    </>
  );
}

export const demo: PlaygroundEntry = {
  id: "popover",
  title: "Popover",
  controls: [
    {
      name: "align",
      label: "Align",
      type: "select",
      options: ["start", "center", "end"],
      defaultValue: "start",
    },
    { name: "width", label: "Width (px)", type: "number", defaultValue: 260, min: 180, max: 420 },
  ],
  render: (props) => (
    <PopoverPreview
      align={props.align as "start" | "center" | "end"}
      width={Number(props.width || 260)}
    />
  ),
  formatCode: (props) =>
    `import { Popover } from "@migpovrap/fox-ui";\n\n<Popover isOpen={open} onClose={onClose} anchorRef={ref} align="${props.align}" width={${props.width}} closeLabel="Close">\n  Popover content\n</Popover>`,
};
