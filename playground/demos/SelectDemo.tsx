import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Select, Stack } from "@miguelraposo/fox-ui";

export default function SelectDemo() {
  return (
    <>
      <PageHeader
        title="Select"
        description="Documentation and examples for the Select component."
      />

      <DemoCard title="Basic">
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
      </DemoCard>
    </>
  );
}
