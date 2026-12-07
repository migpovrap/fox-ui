import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { SelectableCard, Modal, Stack, Button, Text } from "@miguelraposo/fox-ui";

interface OptionItem {
  id: string;
  title: string;
  description: string;
  hasDetails?: boolean;
}

const SINGLE_OPTIONS: OptionItem[] = [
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

const MULTI_OPTIONS: OptionItem[] = [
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
    hasDetails: false,
  },
];

export const SelectableCardDemo = () => {
  const [singleSelected, setSingleSelected] = useState<string>("plan-a");
  const [multiSelected, setMultiSelected] = useState<string[]>(["opt-1", "opt-2"]);
  const [modalOption, setModalOption] = useState<{
    item: OptionItem;
    mode: "single" | "multiple";
  } | null>(null);

  const toggleMulti = (id: string) => {
    setMultiSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSingleClick = (option: OptionItem) => {
    if (option.hasDetails) {
      setModalOption({ item: option, mode: "single" });
    } else {
      setSingleSelected(option.id);
    }
  };

  const handleMultiClick = (option: OptionItem) => {
    if (option.hasDetails) {
      setModalOption({ item: option, mode: "multiple" });
    } else {
      toggleMulti(option.id);
    }
  };

  return (
    <>
      <PageHeader
        title="SelectableCard"
        description="Documentation and examples for the SelectableCard component."
      />

      <DemoCard
        title="Single Selection Mode (Voting Grid Style)"
        description="Single-select mode: selected card maintains the top-right check badge and primary ring. On hover, the badge inverts colors (white background with blue checkmark) against the primary overlay. Cards with details display 'Ver detalhes' on hover and open the details modal.">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(11.5rem, 13.5rem))",
            gap: "2rem 1.5rem",
          }}>
          {SINGLE_OPTIONS.map((option) => {
            const isSelected = singleSelected === option.id;

            return (
              <SelectableCard
                key={option.id}
                selected={isSelected}
                hasDetails={option.hasDetails}
                detailsLabel="Ver detalhes"
                selectedLabel="Voto atual"
                unselectedLabel="Votar"
                onClick={() => handleSingleClick(option)}
                title={option.title}
                media={
                  <SelectableCard.TextFront title={option.title} description={option.description} />
                }
              />
            );
          })}
        </div>
      </DemoCard>

      <DemoCard
        title="Multiple Selection Mode"
        description="Multi-select mode: selected cards display the top-right check badge on idle and invert colors on hover. Cards with details open a modal on click, while cards without details toggle selection immediately.">
        <Stack gap="md">
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Button size="sm" variant="outline" onClick={() => setMultiSelected([])}>
              Clear All
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setMultiSelected(MULTI_OPTIONS.map((o) => o.id))}>
              Select All
            </Button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(11.5rem, 13.5rem))",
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
                    <SelectableCard.TextFront
                      title={option.title}
                      description={option.description}
                    />
                  }
                />
              );
            })}
          </div>
        </Stack>
      </DemoCard>

      {modalOption && (
        <Modal
          open={Boolean(modalOption)}
          onClose={() => setModalOption(null)}
          closeLabel="Close"
          title={modalOption.item.title}
          size="md">
          <Modal.Body>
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
    </>
  );
};
