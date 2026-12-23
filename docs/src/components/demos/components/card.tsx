import { Button, Card, Text } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "card",
  title: "Card",
  controls: [
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["elevated", "flat"],
      defaultValue: "elevated",
    },
    { name: "title", label: "Title", type: "text", defaultValue: "Project Summary" },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 380 }}>
      <Card variant={props.variant as "elevated" | "flat"}>
        <Card.Header title={String(props.title)} description="Last updated 2 hours ago" />
        <Card.Body>
          <Text size="sm" style={{ margin: 0 }}>
            Compound card primitive with Header, Body, and Footer slots.
          </Text>
        </Card.Body>
        <Card.Footer>
          <Button size="sm">Inspect</Button>
        </Card.Footer>
      </Card>
    </div>
  ),
  formatCode: (props) =>
    `import { Card, Button } from "@migpovrap/fox-ui";\n\n<Card variant="${props.variant}">\n  <Card.Header title="${props.title}" />\n  <Card.Body>Content</Card.Body>\n  <Card.Footer><Button size="sm">Inspect</Button></Card.Footer>\n</Card>`,
};
