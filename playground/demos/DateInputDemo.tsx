import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { DateInput } from "@miguelraposo/fox-ui";
import { Stack } from "@miguelraposo/fox-ui";

import { enUS } from "date-fns/locale";

export const DateInputDemo = () => {
  const [date, setDate] = useState<Date>();

  return (
    <>
      <PageHeader
        title="DateInput"
        description="Documentation and examples for the DateInput component."
      />

      <DemoCard title="DateInput (Keyboard & Calendar)">
        <Stack gap="md" style={{ maxWidth: "18.75rem", margin: "0 auto", padding: "2rem" }}>
          <DateInput
            value={date}
            onChange={setDate}
            placeholder="DD/MM/YYYY"
            locale={enUS}
            mobileDrawerTitle="Select Date"
            closeLabel="Close"
          />
          <div style={{ fontSize: "0.85rem", color: "var(--ui-fg-light)" }}>
            Selected Date: {date ? date.toISOString() : "None"}
          </div>
        </Stack>
      </DemoCard>
    </>
  );
};
