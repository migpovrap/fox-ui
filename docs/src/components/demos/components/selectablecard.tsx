"use client";

import { useState } from "react";
import { Button, Modal, SelectableCard, Stack, Text } from "@migpovrap/fox-ui";
import { FiImage } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

interface SelectableOptionItem {
  id: string;
  title: string;
  description: string;
  hasDetails?: boolean;
  hasPhoto?: boolean;
}

const SINGLE_OPTIONS: SelectableOptionItem[] = [
  {
    id: "plan-a",
    title: "Track A",
    description:
      "Focus on developer experience, automated tooling, and rapid iteration across core packages.",
    hasDetails: true,
  },
  {
    id: "plan-b",
    title: "Track B",
    description: "Focus on visual polish, accessibility audits, and comprehensive documentation.",
    hasDetails: true,
  },
  {
    id: "abstain",
    title: "Skip",
    description: "No preference for this cycle.",
    hasDetails: false,
  },
];

const MULTI_OPTIONS: SelectableOptionItem[] = [
  {
    id: "opt-1",
    title: "Option 1",
    description: "Expand automated CI checks with visual regression snapshots.",
    hasDetails: true,
  },
  {
    id: "opt-2",
    title: "Option 2",
    description: "Add new interactive chart and visualization primitives.",
    hasDetails: false,
  },
  {
    id: "opt-3",
    title: "Option 3",
    description: "Host quarterly design system workshops with external contributors.",
    hasDetails: true,
  },
  {
    id: "opt-4",
    title: "Option 4",
    description: "Upgrade playground search with fuzzy matching.",
    hasDetails: true,
    hasPhoto: true,
  },
];

function SelectableCardPreview({ multiple }: { multiple: boolean }) {
  const [singleSelected, setSingleSelected] = useState<string>("plan-a");
  const [multiSelected, setMultiSelected] = useState<string[]>(["opt-1", "opt-2"]);
  const [modalOption, setModalOption] = useState<{
    item: SelectableOptionItem;
    mode: "single" | "multiple";
  } | null>(null);

  const toggleMulti = (id: string) => {
    setMultiSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSingleClick = (option: SelectableOptionItem) => {
    if (option.hasDetails) {
      setModalOption({ item: option, mode: "single" });
    } else {
      setSingleSelected(option.id);
    }
  };

  const handleMultiClick = (option: SelectableOptionItem) => {
    if (option.hasDetails) {
      setModalOption({ item: option, mode: "multiple" });
    } else {
      toggleMulti(option.id);
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: 960 }}>
      {multiple ? (
        <Stack gap="md">
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Button size="sm" variant="outline" onClick={() => setMultiSelected([])}>
              Clear All
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setMultiSelected(MULTI_OPTIONS.map((option) => option.id))}>
              Select All
            </Button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(11.5rem, 1fr))",
              gap: "2rem 1.5rem",
            }}>
            {MULTI_OPTIONS.map((option) => {
              const isSelected = multiSelected.includes(option.id);

              return (
                <SelectableCard
                  key={option.id}
                  multiple
                  selected={isSelected}
                  hasDetails={option.hasDetails}
                  detailsLabel="View details"
                  selectedLabel="Remove"
                  unselectedLabel="Select"
                  onClick={() => handleMultiClick(option)}
                  title={option.title}
                  media={
                    option.hasPhoto ? (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "var(--ui-bg-hover)",
                          color: "var(--ui-fg-light)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                        <FiImage size={44} />
                      </div>
                    ) : (
                      <SelectableCard.TextFront
                        title={option.title}
                        description={option.description}
                      />
                    )
                  }
                />
              );
            })}
          </div>
        </Stack>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(11.5rem, 13.5rem))",
            gap: "2rem 1.5rem",
            justifyContent: "center",
          }}>
          {SINGLE_OPTIONS.map((option) => {
            const isSelected = singleSelected === option.id;

            return (
              <SelectableCard
                key={option.id}
                selected={isSelected}
                hasDetails={option.hasDetails}
                detailsLabel="View details"
                selectedLabel="Keep Choice"
                unselectedLabel="Select"
                onClick={() => handleSingleClick(option)}
                title={option.title}
                media={
                  <SelectableCard.TextFront title={option.title} description={option.description} />
                }
              />
            );
          })}
        </div>
      )}

      {modalOption && (
        <Modal
          open={Boolean(modalOption)}
          onClose={() => setModalOption(null)}
          closeLabel="Close"
          title={modalOption.item.title}
          size="md">
          <Modal.Body>
            {modalOption.item.hasPhoto && (
              <div
                style={{
                  width: "100%",
                  height: 120,
                  borderRadius: 12,
                  marginBottom: 14,
                  background: "var(--ui-bg-hover)",
                  color: "var(--ui-fg-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <FiImage size={40} />
              </div>
            )}
            <Text style={{ margin: "0 0 1rem" }}>{modalOption.item.description}</Text>
          </Modal.Body>
          <Modal.Footer>
            {modalOption.mode === "single" ? (
              <SelectableCard.Action
                selected={singleSelected === modalOption.item.id}
                selectedLabel="Keep Choice"
                unselectedLabel="Select"
                onClick={() => {
                  setSingleSelected(modalOption.item.id);
                  setModalOption(null);
                }}
              />
            ) : (
              <SelectableCard.Action
                selected={multiSelected.includes(modalOption.item.id)}
                selectedLabel="Remove"
                unselectedLabel="Select"
                onClick={() => {
                  toggleMulti(modalOption.item.id);
                  setModalOption(null);
                }}
              />
            )}
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "selectablecard",
  title: "SelectableCard",
  controls: [{ name: "multiple", label: "Multiple Mode", type: "boolean", defaultValue: false }],
  render: (props) => <SelectableCardPreview multiple={Boolean(props.multiple)} />,
  formatCode: (props) =>
    `import { SelectableCard } from "@migpovrap/fox-ui";\n\n<SelectableCard selected={selected}${
      props.multiple ? " multiple" : ""
    } onClick={toggle} title="Pro Workspace" />`,
};
