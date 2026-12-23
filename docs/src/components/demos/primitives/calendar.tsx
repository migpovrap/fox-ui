"use client";

import React, { useState } from "react";
import { Button, Calendar } from "@migpovrap/fox-ui";
import { enUS, pt } from "date-fns/locale";
import { format as formatDate } from "date-fns";
import type { PlaygroundEntry } from "@/components/demos/types";

function CalendarPreview({
  mode,
  localeKey,
  weekStartsOn,
  disablePast,
}: {
  mode: "single" | "range";
  localeKey: "enUS" | "pt";
  weekStartsOn: "auto" | "0" | "1" | "2" | "3" | "4" | "5" | "6";
  disablePast: boolean;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [single, setSingle] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<{ from: Date | undefined; to?: Date | undefined } | undefined>(
    () => {
      const start = new Date();
      const end = new Date();
      end.setDate(start.getDate() + 4);
      return { from: start, to: end };
    }
  );
  const locale = localeKey === "pt" ? pt : enUS;
  const parsedWeekStart =
    weekStartsOn === "auto" ? undefined : (Number(weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6);
  const isDisabled = disablePast ? (date: Date) => date < today : undefined;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      {mode === "range" ? (
        <Calendar
          mode="range"
          locale={locale}
          selected={range}
          onSelect={setRange}
          weekStartsOn={parsedWeekStart}
          disabled={isDisabled}
        />
      ) : (
        <Calendar
          mode="single"
          locale={locale}
          selected={single}
          onSelect={setSingle}
          weekStartsOn={parsedWeekStart}
          disabled={isDisabled}
        />
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
        <span style={{ color: "var(--ui-fg-light)" }}>
          {mode === "range" ? "Range: " : "Selected: "}
          <strong style={{ color: "var(--ui-fg)" }}>
            {mode === "range"
              ? range?.from
                ? `${formatDate(range.from, "PP", { locale })} → ${
                    range.to ? formatDate(range.to, "PP", { locale }) : "..."
                  }`
                : "None"
              : single
                ? formatDate(single, "PP", { locale })
                : "None"}
          </strong>
        </span>
        <Button
          size="sm"
          variant="ghost"
          color="neutral"
          onClick={() => (mode === "range" ? setRange(undefined) : setSingle(undefined))}>
          Clear
        </Button>
      </div>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "calendar",
  title: "Calendar",
  controls: [
    {
      name: "mode",
      label: "Mode",
      type: "select",
      options: ["single", "range"],
      defaultValue: "single",
    },
    {
      name: "locale",
      label: "Locale",
      type: "select",
      options: ["enUS", "pt"],
      defaultValue: "enUS",
    },
    {
      name: "weekStartsOn",
      label: "Week Start",
      type: "select",
      options: [
        { value: "auto", label: "Week start: Auto" },
        { value: "0", label: "0 — Sunday" },
        { value: "1", label: "1 — Monday" },
        { value: "2", label: "2 — Tuesday" },
        { value: "3", label: "3 — Wednesday" },
        { value: "4", label: "4 — Thursday" },
        { value: "5", label: "5 — Friday" },
        { value: "6", label: "6 — Saturday" },
      ],
      defaultValue: "auto",
    },
    { name: "disablePast", label: "Disable Past Dates", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <CalendarPreview
      mode={props.mode as "single" | "range"}
      localeKey={(props.locale as "enUS" | "pt") ?? "enUS"}
      weekStartsOn={(props.weekStartsOn as "auto") ?? "auto"}
      disablePast={Boolean(props.disablePast)}
    />
  ),
  formatCode: (props) =>
    `import { Calendar } from "@migpovrap/fox-ui";\nimport { ${props.locale} } from "date-fns/locale";\n\n<Calendar\n  mode="${props.mode}"\n  locale={${props.locale}}${
      props.weekStartsOn !== "auto" ? `\n  weekStartsOn={${props.weekStartsOn}}` : ""
    }\n/>`,
};
