"use client";

import React from "react";
import { ColourfulText, Heading } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "colourfultext",
  title: "ColourfulText",
  controls: [
    { name: "text", label: "Text", type: "text", defaultValue: "Fox UI Design System" },
    { name: "chunk", label: "Chunk by Word", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <Heading level={2} style={{ margin: 0 }}>
      <ColourfulText as="span" text={String(props.text)} chunk={Boolean(props.chunk)} />
    </Heading>
  ),
  formatCode: (props) =>
    `import { ColourfulText } from "@migpovrap/fox-ui";\n\n<ColourfulText text="${props.text}"${
      props.chunk ? " chunk" : ""
    } />`,
};
