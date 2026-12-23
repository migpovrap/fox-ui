"use client";

import React, { useState } from "react";
import { Badge, Button, Drawer, Stack, Text } from "@migpovrap/fox-ui";
import { DemoSection, DemoStack } from "@/components/demos/DemoSection";
import type { PlaygroundEntry } from "@/components/demos/types";

const DRAWER_SIZES: Array<{
  size: "sm" | "md" | "lg";
  label: string;
  variant?: "solid" | "outline";
}> = [
  { size: "sm", label: "Small Drawer (sm)" },
  { size: "md", label: "Medium Drawer (md)" },
  { size: "lg", label: "Large Drawer (lg)", variant: "outline" },
];

const NAV_ITEMS = ["Home", "Profile", "Settings", "Billing"];

function DrawerDemo() {
  const [openRight, setOpenRight] = useState(false);
  const [openLeft, setOpenLeft] = useState(false);
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <DemoStack>
      <DemoSection
        title="Responsive Drawer / Slide-Over"
        description="Responsive panel that slides in from the edge with compound Header, Body, and Footer sub-components.">
        <Stack direction="row" gap="md" wrap>
          {DRAWER_SIZES.map(({ size: btnSize, label, variant }) => (
            <Button
              key={btnSize}
              variant={variant}
              onClick={() => {
                setSize(btnSize);
                setOpenRight(true);
              }}>
              {label}
            </Button>
          ))}
        </Stack>

        <Drawer
          open={openRight}
          onClose={() => setOpenRight(false)}
          closeLabel="Close"
          size={size}
          position="right"
          title="Member Management"
          subtitle="View and edit member profile information"
          badge={<Badge variant="primary">Active</Badge>}>
          <Drawer.Body>
            <Stack gap="md">
              <Text>
                This panel slides smoothly from the edge and provides clean focus trapping and
                escape dismissal.
              </Text>
              <div>
                <strong>Member ID:</strong> #2026-042
              </div>
              <div>
                <strong>Team:</strong> Engineering &amp; Design
              </div>
            </Stack>
          </Drawer.Body>
          <Drawer.Footer>
            <Button variant="ghost" onClick={() => setOpenRight(false)}>
              Cancel
            </Button>
            <Button variant="solid" color="primary" onClick={() => setOpenRight(false)}>
              Save Changes
            </Button>
          </Drawer.Footer>
        </Drawer>
      </DemoSection>

      <DemoSection title="Left Navigation Drawer">
        <Stack direction="row" gap="md" wrap>
          <Button variant="outline" onClick={() => setOpenLeft(true)}>
            Open Left Drawer
          </Button>
        </Stack>
        <Drawer
          open={openLeft}
          position="left"
          size="sm"
          onClose={() => setOpenLeft(false)}
          closeLabel="Close"
          title="Navigation Menu">
          <Drawer.Body>
            <Stack gap="sm">
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item}
                  variant="ghost"
                  color="neutral"
                  onClick={() => setOpenLeft(false)}>
                  {item}
                </Button>
              ))}
            </Stack>
          </Drawer.Body>
        </Drawer>
      </DemoSection>
    </DemoStack>
  );
}

export const demo: PlaygroundEntry = {
  id: "drawer",
  title: "Drawer",
  controls: [],
  render: () => <DrawerDemo />,
  formatCode: () =>
    `import { Drawer, Button } from "@migpovrap/fox-ui";\n\n<Drawer open={open} onClose={onClose} position="right" size="md" title="Member Management" closeLabel="Close">\n  <Drawer.Body>...</Drawer.Body>\n</Drawer>`,
};
