import { DemoPage } from "../components/DemoPage";
import { ColourPicker, Stack } from "@migpovrap/fox-ui";

export default function ColourPickerDemo() {
  return (
    <DemoPage
      title="ColourPicker"
      description="Documentation and examples for the ColourPicker component.">
      <DemoPage.Card title="Basic">
        <Stack style={{ maxWidth: "18.75rem" }}>
          <ColourPicker default_value="#ea580c" labels={{ hue: "Hue", hex: "Hex colour" }} />
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
