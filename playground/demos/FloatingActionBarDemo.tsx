import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import {
  FloatingActionBar,
  SelectableCard,
  Button,
  Stack,
  Text,
  Alert,
} from "@miguelraposo/fox-ui";

const CANDIDATES = [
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

export const FloatingActionBarDemo = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(["1", "2"]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    Alert.success(`Submitted (${selectedIds.length} selected)`, { closeLabel: "Close" });
  };

  return (
    <>
      <PageHeader
        title="FloatingActionBar"
        description="Documentation and examples for the FloatingActionBar component."
      />

      <DemoCard
        title="Floating Action Bar"
        description="Sticky bottom pill toolbar. Click cards below to select items and interact with the floating bar.">
        <Stack gap="md">
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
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
              onClick={() => setSelectedIds(CANDIDATES.map((c) => c.id))}
              disabled={selectedIds.length === CANDIDATES.length}>
              Select All
            </Button>
            <Text variant="muted" size="sm" style={{ margin: 0, marginInlineStart: "auto" }}>
              {selectedIds.length === 0
                ? "No items selected (bar hidden)"
                : `${selectedIds.length} of ${CANDIDATES.length} selected`}
            </Text>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(11.5rem, 13.5rem))",
              gap: "1.5rem",
              paddingBlock: "0.5rem",
            }}>
            {CANDIDATES.map((candidate) => {
              const isSelected = selectedIds.includes(candidate.id);
              return (
                <SelectableCard
                  key={candidate.id}
                  multiple
                  selected={isSelected}
                  overlayText={isSelected ? "Remove" : "Select"}
                  onClick={() => toggleSelect(candidate.id)}
                  title={candidate.title}
                  media={
                    <SelectableCard.TextFront
                      title={candidate.role}
                      description={candidate.description}
                    />
                  }
                />
              );
            })}
          </div>
        </Stack>

        {selectedIds.length > 0 && (
          <FloatingActionBar
            ariaLabel="Selection actions"
            countText={`${selectedIds.length} of ${CANDIDATES.length} selected`}
            action={
              <Button
                type="button"
                variant="solid"
                color="primary"
                shape="pill"
                onClick={handleSubmit}>
                Submit
              </Button>
            }
          />
        )}
      </DemoCard>
    </>
  );
};
