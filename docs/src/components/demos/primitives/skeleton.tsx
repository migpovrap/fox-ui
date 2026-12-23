"use client";

import React from "react";
import { Skeleton, Stack } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "skeleton",
  title: "Skeleton",
  controls: [
    {
      name: "animation",
      label: "Animation",
      type: "select",
      options: ["pulse", "wave", "none"],
      defaultValue: "pulse",
    },
  ],
  render: (props) => {
    const anim = props.animation as "pulse" | "wave" | "none";
    return (
      <Stack gap="md" style={{ width: "100%", maxWidth: 400 }}>
        <Stack direction="row" gap="md" align="center">
          <Skeleton variant="circular" animation={anim} width={48} height={48} />
          <Stack gap="sm" style={{ flex: 1 }}>
            <Skeleton variant="text" animation={anim} width="60%" />
            <Skeleton variant="text" animation={anim} width="40%" />
          </Stack>
        </Stack>
        <Skeleton variant="rectangular" animation={anim} height={140} />
        <Skeleton variant="text" animation={anim} width="85%" />
        <Skeleton variant="text" animation={anim} width="70%" />
      </Stack>
    );
  },
  formatCode: (props) =>
    `import { Skeleton, Stack } from "@migpovrap/fox-ui";\n\n<Stack gap="md" style={{ maxWidth: 400 }}>\n  <Stack direction="row" gap="md" align="center">\n    <Skeleton variant="circular" animation="${props.animation}" width={48} height={48} />\n    <Stack gap="sm" style={{ flex: 1 }}>\n      <Skeleton variant="text" animation="${props.animation}" width="60%" />\n      <Skeleton variant="text" animation="${props.animation}" width="40%" />\n    </Stack>\n  </Stack>\n  <Skeleton variant="rectangular" animation="${props.animation}" height={140} />\n</Stack>`,
};
