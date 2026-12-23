"use client";

import React from "react";
import { Heading } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "heading",
  title: "Heading",
  controls: [
    {
      name: "level",
      label: "Level",
      type: "select",
      options: [
        { value: "1", label: "H1" },
        { value: "2", label: "H2" },
        { value: "3", label: "H3" },
        { value: "4", label: "H4" },
        { value: "5", label: "H5" },
        { value: "6", label: "H6" },
      ],
      defaultValue: "2",
    },
    { name: "text", label: "Text", type: "text", defaultValue: "Section Heading" },
  ],
  render: (props) => (
    <Heading level={Number(props.level) as 1 | 2 | 3 | 4 | 5 | 6} style={{ margin: 0 }}>
      {String(props.text)}
    </Heading>
  ),
  formatCode: (props) =>
    `import { Heading } from "@migpovrap/fox-ui";\n\n<Heading level={${props.level}}>${props.text}</Heading>`,
};
