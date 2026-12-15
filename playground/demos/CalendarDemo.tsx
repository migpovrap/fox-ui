import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { PropsTable } from "../components/PropsTable";
import {
  Calendar,
  Stack,
  Button,
  PillSelector,
  Select,
  Text,
  type CalendarDateRange,
} from "@migpovrap/fox-ui";
import { format } from "date-fns";
import { enUS, pt } from "date-fns/locale";

type LocaleKey = "enUS" | "pt";
type WeekStartValue = "auto" | "0" | "1" | "2" | "3" | "4" | "5" | "6";
type WeekDayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const LOCALES = { enUS, pt } as const;

export const CalendarDemo = () => {
  const [singleDate, setSingleDate] = useState<Date | undefined>(() => new Date());
  const [localeKey, setLocaleKey] = useState<LocaleKey>("enUS");
  const [weekStartSetting, setWeekStartSetting] = useState<WeekStartValue>("auto");
  const [rangeDate, setRangeDate] = useState<CalendarDateRange | undefined>(() => {
    const from = new Date();
    const to = new Date(from.getTime() + 4 * 24 * 60 * 60 * 1000);
    return { from, to };
  });

  const activeLocale = LOCALES[localeKey];
  const weekStartsOnOverride =
    weekStartSetting === "auto" ? undefined : (Number(weekStartSetting) as WeekDayIndex);

  return (
    <DemoPage title="Calendar" description="Interactive date and date-range calendar picker.">
      <DemoPage.Card
        title="Single Selection"
        description="Select a single date. Derives weekStartsOn from the date-fns locale unless overridden."
        code={`<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  locale={locale}
  weekStartsOn={weekStartsOn}
/>

{date ? format(date, "P", { locale }) : "None"}`}>
        <Stack gap="md" align="center">
          <Stack direction="row" gap="md" align="center" wrap justify="center">
            <PillSelector
              size="sm"
              value={localeKey}
              onChange={(val) => setLocaleKey(val as LocaleKey)}
              options={[
                { id: "enUS", label: "enUS" },
                { id: "pt", label: "pt" },
              ]}
            />
            <div style={{ minWidth: "12.5rem" }}>
              <Select
                aria-label="weekStartsOn"
                closeLabel="Close"
                value={weekStartSetting}
                onChange={(val) => setWeekStartSetting(val as WeekStartValue)}
                options={[
                  { label: "Week start: Auto", value: "auto" },
                  { label: "0 — Sunday", value: "0" },
                  { label: "1 — Monday", value: "1" },
                  { label: "2 — Tuesday", value: "2" },
                  { label: "3 — Wednesday", value: "3" },
                  { label: "4 — Thursday", value: "4" },
                  { label: "5 — Friday", value: "5" },
                  { label: "6 — Saturday", value: "6" },
                ]}
              />
            </div>
          </Stack>

          <Calendar
            mode="single"
            selected={singleDate}
            onSelect={setSingleDate}
            locale={activeLocale}
            weekStartsOn={weekStartsOnOverride}
          />

          <Stack direction="row" gap="sm" align="center">
            <DemoPage.Result label="Selected:">
              {singleDate ? format(singleDate, "P", { locale: activeLocale }) : "None"}
            </DemoPage.Result>
            <Text size="sm" variant="muted" style={{ margin: 0 }}>
              ({localeKey === "enUS" ? "MM/dd/yyyy" : "dd/MM/yyyy"})
            </Text>
            {singleDate && (
              <Button
                variant="ghost"
                color="neutral"
                size="sm"
                onClick={() => setSingleDate(undefined)}>
                Clear
              </Button>
            )}
          </Stack>
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title="Range Selection"
        description="Click or drag to select a start and end date."
        code={`<Calendar mode="range" selected={range} onSelect={setRange} />`}>
        <Stack gap="md" align="center">
          <Calendar mode="range" selected={rangeDate} onSelect={setRangeDate} />
          <Stack direction="row" gap="sm" align="center">
            <DemoPage.Result label="Range:">
              {rangeDate?.from ? format(rangeDate.from, "PP") : "—"}
              {" → "}
              {rangeDate?.to ? format(rangeDate.to, "PP") : "—"}
            </DemoPage.Result>
            {(rangeDate?.from || rangeDate?.to) && (
              <Button
                variant="ghost"
                color="neutral"
                size="sm"
                onClick={() => setRangeDate(undefined)}>
                Clear
              </Button>
            )}
          </Stack>
        </Stack>
      </DemoPage.Card>

      <PropsTable
        title="CalendarProps"
        props={[
          {
            name: "mode",
            type: '"single" | "range"',
            defaultValue: '"single"',
            description: "Single date or date-range selection",
          },
          {
            name: "selected",
            type: "Date | CalendarDateRange",
            description: "Controlled selected value",
          },
          {
            name: "defaultSelected",
            type: "Date | CalendarDateRange",
            description: "Initial uncontrolled value",
          },
          {
            name: "onSelect",
            type: "(value) => void",
            description: "Called when selection changes",
          },
          {
            name: "locale",
            type: "Locale",
            description: "date-fns locale for labels and default week start",
          },
          {
            name: "weekStartsOn",
            type: "0 | 1 | 2 | 3 | 4 | 5 | 6",
            defaultValue: "from locale / 1",
            description: "First day of week (0 = Sun … 6 = Sat)",
          },
          {
            name: "month",
            type: "Date",
            description: "Controlled visible month",
          },
          {
            name: "defaultMonth",
            type: "Date",
            defaultValue: "today",
            description: "Initial uncontrolled month",
          },
          {
            name: "onMonthChange",
            type: "(month: Date) => void",
            description: "Called when visible month changes",
          },
          {
            name: "fromYear",
            type: "number",
            defaultValue: "year - 50",
            description: "Earliest selectable year",
          },
          {
            name: "toYear",
            type: "number",
            defaultValue: "year + 10",
            description: "Latest selectable year",
          },
          {
            name: "minDate",
            type: "Date",
            description: "Minimum selectable date",
          },
          {
            name: "maxDate",
            type: "Date",
            description: "Maximum selectable date",
          },
          {
            name: "disabled",
            type: "Date[] | ((d: Date) => boolean)",
            description: "Disabled dates or predicate",
          },
          {
            name: "closeLabel",
            type: "string",
            defaultValue: '"Close"',
            description: "Mobile picker close button label",
          },
          {
            name: "className",
            type: "string",
            description: "Root element class name",
          },
          {
            name: "style",
            type: "CSSProperties",
            description: "Root element inline styles",
          },
          {
            name: "ref",
            type: "Ref<HTMLDivElement>",
            description: "Ref to root container",
          },
        ]}
      />

      <PropsTable
        title="CalendarDateRange"
        props={[
          {
            name: "from",
            type: "Date | undefined",
            required: true,
            description: "Range start date",
          },
          {
            name: "to",
            type: "Date | undefined",
            description: "Range end date",
          },
        ]}
      />
    </DemoPage>
  );
};
