import { Stack } from "@migpovrap/fox-ui";
import { DemoPage } from "../components/DemoPage";

export default function StackDemo() {
  return (
    <DemoPage title="Stack" description="Documentation and examples for the Stack component.">
      <DemoPage.Card title="Stack Component">
        <Stack direction="row" gap="md" align="center" wrap>
          {["var(--ui-primary)", "var(--ui-secondary)", "var(--ui-tertiary)"].map((bg) => (
            <div key={bg} style={{ background: bg, width: 50, height: 50, borderRadius: "8px" }} />
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
