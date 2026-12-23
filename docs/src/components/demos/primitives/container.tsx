"use client";

import React from "react";
import { Container, Stack, Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "container",
  title: "Container",
  controls: [],
  render: () => (
    <Stack gap="lg" style={{ width: "100%" }}>
      {(["sm", "md", "lg", "xl"] as const).map((sz) => (
        <Container
          key={sz}
          size={sz}
          style={{
            background: "var(--ui-bg-hover)",
            padding: "1.5rem",
            borderRadius: 8,
          }}>
          <Text style={{ margin: 0, textAlign: "center" }}>Container {sz.toUpperCase()}</Text>
        </Container>
      ))}
    </Stack>
  ),
  formatCode: () =>
    `import { Container } from "@migpovrap/fox-ui";\n\n<Container size="md">\n  Content\n</Container>`,
};
