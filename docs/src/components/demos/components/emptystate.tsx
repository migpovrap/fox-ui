import { Button, EmptyState } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "emptystate",
  title: "EmptyState",
  controls: [
    { name: "title", label: "Title", type: "text", defaultValue: "No results found" },
    {
      name: "description",
      label: "Description",
      type: "text",
      defaultValue: "Try adjusting your search or filter criteria.",
    },
  ],
  render: (props) => (
    <EmptyState
      title={String(props.title)}
      description={String(props.description)}
      action={<Button size="sm">Reset filters</Button>}
    />
  ),
  formatCode: (props) =>
    `import { EmptyState, Button } from "@migpovrap/fox-ui";\n\n<EmptyState title="${props.title}" description="${props.description}" action={<Button size="sm">Reset</Button>} />`,
};
