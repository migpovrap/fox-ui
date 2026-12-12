import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { WheelPicker, Stack, Button, type WheelPickerColumn } from "@migpovrap/fox-ui";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 21 }, (_, i) => CURRENT_YEAR - 10 + i);

const pad = (n: number) => String(n).padStart(2, "0");

export const WheelPickerDemo = () => {
  const [hour, setHour] = useState("14");
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [year, setYear] = useState(() => CURRENT_YEAR);
  const [period, setPeriod] = useState("PM");

  const singleColumn: WheelPickerColumn<string>[] = [
    {
      key: "hours",
      ariaLabel: "Hours",
      width: 80,
      loop: true,
      value: hour,
      options: Array.from({ length: 24 }, (_, i) => pad(i)).map((h) => ({ value: h, label: h })),
      onChange: setHour,
    },
  ];

  const monthYearColumns: WheelPickerColumn<string | number>[] = [
    {
      key: "month",
      ariaLabel: "Month",
      width: 140,
      loop: true,
      value: month,
      options: MONTHS.map((label, value) => ({ value, label })),
      onChange: (v) => setMonth(Number(v)),
    },
    {
      key: "year",
      ariaLabel: "Year",
      width: 88,
      value: year,
      options: YEARS.map((y) => ({ value: y, label: String(y) })),
      onChange: (v) => setYear(Number(v)),
    },
  ];

  const periodColumn: WheelPickerColumn<string>[] = [
    {
      key: "period",
      ariaLabel: "Period",
      width: 80,
      value: period,
      options: ["AM", "PM"].map((p) => ({ value: p, label: p })),
      onChange: setPeriod,
    },
  ];

  return (
    <DemoPage
      title="WheelPicker"
      description="Documentation and examples for the WheelPicker component.">
      <DemoPage.Card
        title="Single Column (loop)"
        description="One looping drum column. Drag, scroll, click an item, or use the arrow keys.">
        <Stack gap="md" align="center">
          <WheelPicker columns={singleColumn} />
          <DemoPage.Result label="Selected hour:">{hour || "None"}</DemoPage.Result>
          <Button variant="ghost" color="neutral" size="sm" onClick={() => setHour("00")}>
            Reset to 00
          </Button>
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Month & Year (multi-column)"
        description="Two columns side by side — the same month/year wheel Calendar uses on mobile. Month loops; year clamps to its range.">
        <Stack gap="md" align="center">
          <WheelPicker columns={monthYearColumns} />
          <DemoPage.Result label="Selected:">
            {MONTHS[month]} {year}
          </DemoPage.Result>
          <Button
            variant="ghost"
            color="neutral"
            size="sm"
            onClick={() => {
              setMonth(new Date().getMonth());
              setYear(CURRENT_YEAR);
            }}>
            Reset to current month/year
          </Button>
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Clamped Column (loop={false})"
        description="A short column without looping stops at its first and last options.">
        <Stack gap="md" align="center">
          <WheelPicker columns={periodColumn} />
          <DemoPage.Result label="Selected period:">{period}</DemoPage.Result>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
