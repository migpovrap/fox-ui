import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { TimePicker, Stack, Button, type TimeRangeValue } from "@miguelraposo/fox-ui";
import styles from "./TimePickerDemo.module.css";

export const TimePickerDemo = () => {
  const [singleTime, setSingleTime] = useState<string>("14:30");
  const [rangeTime, setRangeTime] = useState<TimeRangeValue>({
    start: "09:00",
    end: "17:30",
  });

  return (
    <>
      <PageHeader
        title="TimePicker"
        description="Documentation and examples for the TimePicker component."
      />

      <DemoCard
        title="Single Selection (Inline)"
        description="Select a single time using the infinite 3D iOS drum wheel.">
        <Stack gap="md" align="center" className={styles.demoContent}>
          <TimePicker
            value={singleTime}
            onChange={setSingleTime}
            labels={{ hours: "Hours", minutes: "Minutes" }}
          />
          <div className={styles.selectedText}>
            Selected time:{" "}
            <strong className={styles.selectedHighlight}>{singleTime || "None"}</strong>
          </div>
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
      </DemoCard>

      <DemoCard
        title="Range Selection (range={true})"
        description="Select a time interval with start and end times using flat typography headers.">
        <Stack gap="md" align="center" className={styles.demoContent}>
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
          <div className={styles.selectedText}>
            Selected range:{" "}
            <strong className={styles.selectedHighlight}>
              {rangeTime.start} — {rangeTime.end}
            </strong>
          </div>
          <Button
            variant="ghost"
            color="neutral"
            size="sm"
            onClick={() => setRangeTime({ start: "09:00", end: "18:00" })}>
            Reset default (09:00 — 18:00)
          </Button>
        </Stack>
      </DemoCard>
    </>
  );
};

export default TimePickerDemo;
