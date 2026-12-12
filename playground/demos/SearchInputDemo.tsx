import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { SearchInput, Text, Stack } from "@migpovrap/fox-ui";

export const SearchInputDemo = () => {
  const [value, setValue] = useState("");

  return (
    <DemoPage
      title="SearchInput"
      description="Documentation and examples for the SearchInput component.">
      <DemoPage.Card title="Search Input">
        <Stack gap="md" style={{ width: "18.75rem" }}>
          <SearchInput
            value={value}
            onChange={setValue}
            placeholder="Search users..."
            clearLabel="Clear search"
          />
        </Stack>
        <Text style={{ marginTop: "1rem" }}>
          Current search query: <strong>{value || "None"}</strong>
        </Text>
      </DemoPage.Card>
    </DemoPage>
  );
};
