"use client";

import React from "react";
import { Button, Divider, FloatingCard, Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "floatingcard",
  title: "FloatingCard",
  controls: [
    {
      name: "shape",
      label: "Shape",
      type: "select",
      options: ["card", "pill"],
      defaultValue: "card",
    },
    {
      name: "divider",
      label: "Divider",
      type: "select",
      options: ["top", "bottom", "none"],
      defaultValue: "top",
    },
    { name: "draggable", label: "Draggable", type: "boolean", defaultValue: true },
    { name: "title", label: "Title", type: "text", defaultValue: "Floating Panel" },
  ],
  render: (props) =>
    props.shape === "pill" ? (
      <FloatingCard
        shape="pill"
        draggable={Boolean(props.draggable)}
        style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px" }}>
        <FloatingCard.Handle />
        <Text size="sm" style={{ margin: 0, fontWeight: 500 }}>
          {String(props.title || "Floating Panel")}
        </Text>
        <Button size="sm" shape="pill">
          Action
        </Button>
      </FloatingCard>
    ) : (
      <FloatingCard
        shape="card"
        draggable={Boolean(props.draggable)}
        style={{ width: "100%", maxWidth: 340 }}>
        {props.divider === "top" ? (
          <FloatingCard.Header
            title={String(props.title || "Floating Panel")}
            action={<FloatingCard.Handle />}
          />
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 16px 4px",
            }}>
            <Text size="sm" style={{ margin: 0, fontWeight: 600 }}>
              {String(props.title || "Floating Panel")}
            </Text>
            <FloatingCard.Handle />
          </div>
        )}
        <FloatingCard.Body>
          <Text size="sm" variant="muted" style={{ margin: 0 }}>
            Drag the header or handle to reposition this card on desktop or mobile.
          </Text>
        </FloatingCard.Body>
        {props.divider === "bottom" ? <FloatingCard.Divider /> : null}
        {props.divider === "bottom" ? (
          <div
            style={{ padding: "10px 16px", display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Button size="sm" variant="outline" color="neutral">
              Cancel
            </Button>
            <Button size="sm">Apply</Button>
          </div>
        ) : null}
      </FloatingCard>
    ),
  formatCode: (props) =>
    props.shape === "pill"
      ? `import { FloatingCard, Button } from "@migpovrap/fox-ui";\n\n<FloatingCard shape="pill" draggable={${props.draggable}}>\n  <FloatingCard.Handle />\n  <span>${props.title}</span>\n  <Button size="sm" shape="pill">Action</Button>\n</FloatingCard>`
      : `import { FloatingCard } from "@migpovrap/fox-ui";\n\n<FloatingCard draggable={${props.draggable}}>\n  <FloatingCard.Header title="${props.title}" action={<FloatingCard.Handle />} />\n  <FloatingCard.Body>Drag to reposition.</FloatingCard.Body>${
          props.divider === "bottom" ? "\n  <FloatingCard.Divider />" : ""
        }\n</FloatingCard>`,
};
