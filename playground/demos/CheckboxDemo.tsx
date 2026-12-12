import { DemoPage } from "../components/DemoPage";
import { Checkbox, Stack } from "@migpovrap/fox-ui";

const CHECKBOX_STATES = [
  { label: "I accept the terms and conditions", props: {} },
  { label: "Subscribe to newsletter", props: { defaultChecked: true } },
  { label: "Disabled checkbox", props: { disabled: true } },
];

export default function CheckboxDemo() {
  return (
    <DemoPage title="Checkbox" description="Documentation and examples for the Checkbox component.">
      <DemoPage.Card title="Basic">
        <Stack gap="md">
          {CHECKBOX_STATES.map((state) => (
            <Checkbox key={state.label} label={state.label} {...state.props} />
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
