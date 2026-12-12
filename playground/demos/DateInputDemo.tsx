import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { DateInput } from "@migpovrap/fox-ui";
import { Stack } from "@migpovrap/fox-ui";

import { enUS } from "date-fns/locale";

export const DateInputDemo = () => {
  const [date, setDate] = useState<Date>();

  return (
    <DemoPage
      title="DateInput"
      description="Documentation and examples for the DateInput component.">
      <DemoPage.Card title="DateInput (Keyboard & Calendar)">
        <Stack gap="md" align="center">
          <DateInput
            value={date}
            onChange={setDate}
            placeholder="DD/MM/YYYY"
            locale={enUS}
            mobileDrawerTitle="Select Date"
            closeLabel="Close"
          />
          <DemoPage.Result label="Selected Date:">
            {date ? date.toISOString() : "None"}
          </DemoPage.Result>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
