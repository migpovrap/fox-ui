import { Accordion } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "accordion",
  title: "Accordion",
  controls: [
    {
      name: "type",
      label: "Mode",
      type: "select",
      options: ["single", "multiple"],
      defaultValue: "single",
    },
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["default", "flush"],
      defaultValue: "default",
    },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <Accordion
        type={props.type as "single" | "multiple"}
        variant={props.variant as "default" | "flush"}
        defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>What is @layer ui?</Accordion.Trigger>
          <Accordion.Content>
            All Fox UI styles live inside CSS @layer ui so your unlayered overrides always win.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Does it support React 19?</Accordion.Trigger>
          <Accordion.Content>
            Yes, Fox UI is built specifically for React 19+ with ref-as-prop support.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
  formatCode: (props) =>
    `import { Accordion } from "@migpovrap/fox-ui";\n\n<Accordion type="${props.type}" variant="${props.variant}" defaultValue="item-1">\n  <Accordion.Item value="item-1">\n    <Accordion.Trigger>Question</Accordion.Trigger>\n    <Accordion.Content>Answer</Accordion.Content>\n  </Accordion.Item>\n</Accordion>`,
};
