import { DemoPage } from "../components/DemoPage";
import { Card, CardHeader, CardBody, Text, Stack } from "@migpovrap/fox-ui";

export default function CardDemo() {
  return (
    <DemoPage title="Card" description="Documentation and examples for the Card component.">
      <DemoPage.Card title="Basic">
        <Stack style={{ maxWidth: 400 }}>
          <Card variant="elevated">
            <CardHeader title="Project Details" description="Manage your project settings here." />
            <CardBody>
              <Text variant="muted">This is the body of the card where content goes.</Text>
            </CardBody>
          </Card>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
