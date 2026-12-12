import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { HourInput, Stack } from "@migpovrap/fox-ui";

export const HourInputDemo = () => {
  const [time, setTime] = useState<string>("14:30");

  return (
    <DemoPage
      title="HourInput"
      description="Documentation and examples for the HourInput component.">
      <DemoPage.Card title="HourInput (Keyboard & Time Belt Popover)">
        <Stack gap="md" align="center">
          <HourInput
            value={time}
            onChange={setTime}
            placeholder="HH:MM"
            mobileDrawerTitle="Select Time"
            closeLabel="Close"
            timePickerLabels={{ hours: "Hours", minutes: "Minutes" }}
          />
          <DemoPage.Result label="Selected Time:">{time || "None"}</DemoPage.Result>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};

export default HourInputDemo;
