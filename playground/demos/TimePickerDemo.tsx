import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { TimePicker, Stack, Button, type TimeRangeValue } from "@migpovrap/fox-ui";

export const TimePickerDemo = () => {
  const [singleTime, setSingleTime] = useState<string>("14:30");
  const [rangeTime, setRangeTime] = useState<TimeRangeValue>({
    start: "09:00",
    end: "17:30",
  });

  return (
    <DemoPage
      title="TimePicker"
      description="Documentation and examples for the TimePicker component. Built on WheelPicker — see the WheelPicker demo for the underlying drum primitive.">
      <DemoPage.Card
        title="Single Selection (Inline)"
        description="Select a single time using the infinite 3D iOS drum wheel.">
        <Stack gap="md" align="center">
          <TimePicker
            value={singleTime}
            onChange={setSingleTime}
            labels={{ hours: "Hours", minutes: "Minutes" }}
          />
          <DemoPage.Result label="Selected time:">{singleTime || "None"}</DemoPage.Result>
          {singleTime && (
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setSingleTime("00:00")}>
              Reset to 00:00
            </Button>
          )}
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Range Selection (range={true})"
        description="Select a time interval with start and end times using flat typography headers.">
        <Stack gap="md" align="center">
          <TimePicker
            range
            value={rangeTime}
            onChange={setRangeTime}
            labels={{
              rangeGroup: "Time range",
              start: "Start time",
              end: "End time",
              hours: "Hours",
              minutes: "Minutes",
            }}
          />
          <DemoPage.Result label="Selected range:">
            {rangeTime.start} — {rangeTime.end}
          </DemoPage.Result>
          <Button
            variant="ghost"
            color="neutral"
            size="sm"
            onClick={() => setRangeTime({ start: "09:00", end: "18:00" })}>
            Reset default (09:00 — 18:00)
          </Button>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};

export default TimePickerDemo;
