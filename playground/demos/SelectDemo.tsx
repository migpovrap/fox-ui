import { DemoPage } from "../components/DemoPage";
import { Select, Stack } from "@migpovrap/fox-ui";

export default function SelectDemo() {
  return (
    <DemoPage title="Select" description="Documentation and examples for the Select component.">
      <DemoPage.Card title="Basic">
        <Stack style={{ maxWidth: "25rem" }}>
          <Select
            label="Primary Role"
            placeholder="Select a role"
            closeLabel="Close"
            options={[
              { label: "Administrator", value: "admin" },
              { label: "Member", value: "member" },
            ]}
          />
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
