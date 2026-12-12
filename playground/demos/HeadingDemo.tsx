import { DemoPage } from "../components/DemoPage";
import { Heading, Stack } from "@migpovrap/fox-ui";

export default function HeadingDemo() {
  const levels = [1, 2, 3, 4, 5, 6] as const;

  return (
    <DemoPage title="Heading" description="Documentation and examples for the Heading component.">
      <DemoPage.Card title="Basic">
        <Stack gap="md">
          {levels.map((level) => (
            <Heading key={level} level={level}>
              Heading Level {level}
            </Heading>
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
