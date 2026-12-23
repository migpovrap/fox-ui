"use client";

import { useState } from "react";
import { Alert, Button, FloatingActionBar, SelectableCard, Stack, Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

const FLOATING_BAR_ITEMS = [
  {
    id: "1",
    title: "Option A",
    role: "Product Lead",
    description: "Roadmap prioritization, customer discovery, and release planning.",
  },
  {
    id: "2",
    title: "Option B",
    role: "Engineering Lead",
    description: "Architecture decisions, code quality, and infrastructure reliability.",
  },
  {
    id: "3",
    title: "Option C",
    role: "Design Lead",
    description: "Design tokens, accessibility standards, and component ergonomics.",
  },
  {
    id: "4",
    title: "Option D",
    role: "Operations Lead",
    description: "Documentation, community outreach, and release automation.",
  },
];

function FloatingActionBarPreview() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["1", "2"]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ width: "100%", maxWidth: 820 }}>
      <Stack gap="md">
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSelectedIds([])}
            disabled={selectedIds.length === 0}>
            Clear Selection
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSelectedIds(FLOATING_BAR_ITEMS.map((item) => item.id))}
            disabled={selectedIds.length === FLOATING_BAR_ITEMS.length}>
            Select All
          </Button>
          <Text variant="muted" size="sm" style={{ margin: 0, marginInlineStart: "auto" }}>
            {selectedIds.length === 0
              ? "No items selected (bar hidden)"
              : `${selectedIds.length} of ${FLOATING_BAR_ITEMS.length} selected`}
          </Text>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(11.5rem, 13.5rem))",
            gap: 20,
            paddingBlock: 8,
          }}>
          {FLOATING_BAR_ITEMS.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <SelectableCard
                key={item.id}
                multiple
                selected={isSelected}
                overlayText={isSelected ? "Remove" : "Select"}
                onClick={() => toggleSelect(item.id)}
                title={item.title}
                media={
                  <SelectableCard.TextFront title={item.role} description={item.description} />
                }
              />
            );
          })}
        </div>
      </Stack>

      {selectedIds.length > 0 && (
        <FloatingActionBar
          ariaLabel="Selection actions"
          countText={`${selectedIds.length} of ${FLOATING_BAR_ITEMS.length} selected`}
          action={
            <Button
              type="button"
              variant="solid"
              color="primary"
              shape="pill"
              onClick={() =>
                Alert.success(`Submitted (${selectedIds.length} selected)`, {
                  closeLabel: "Close",
                })
              }>
              Submit
            </Button>
          }
        />
      )}
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "floatingactionbar",
  title: "FloatingActionBar",
  controls: [],
  render: () => <FloatingActionBarPreview />,
  formatCode: () =>
    `import { FloatingActionBar, Button } from "@migpovrap/fox-ui";\n\n<FloatingActionBar\n  ariaLabel="Selection actions"\n  countText="2 of 4 selected"\n  action={<Button variant="solid" color="primary" shape="pill">Submit</Button>}\n/>`,
};
