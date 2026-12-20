"use client";

import React, { useMemo, useState } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../Button/Button";
import { WheelPicker, WheelPickerColumn } from "../WheelPicker/WheelPicker";
import styles from "./TimePicker.module.css";

export interface TimeRangeValue {
  start: string;
  end: string;
}

export type Pair = [number, number];
export const DAY = 1440;

export const pad = (n: number) => String(n).padStart(2, "0");

export const nowMinutes = () => {
  const now = new Date();
  return now.getHours() * 60 + Math.floor(now.getMinutes() / 5) * 5;
};

export function formatTime(minutes: number, fmt: "12h" | "24h" = "24h"): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = pad(minutes % 60);
  if (fmt === "24h") return `${pad(h)}:${m}`;
  return `${pad(h % 12 || 12)}:${m} ${h >= 12 ? "PM" : "AM"}`;
}

export function parseTime(text?: string, fallback = 0): number {
  const match = text?.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (!match) return fallback;
  let h = Number(match[1]);
  const period = match[3]?.toUpperCase();
  if (period === "PM" && h < 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return (h % 24) * 60 + (Number(match[2]) % 60);
}

export function parsePair(val: string | TimeRangeValue | undefined, fallback: Pair): Pair {
  if (!val) return fallback;
  const [s, e] = typeof val === "string" ? val.split(/[–-]/) : [val.start, val.end];
  return [parseTime(s, fallback[0]), parseTime(e, fallback[1])];
}

export interface TimePickerLabels {
  rangeGroup?: string;
  start?: string;
  end?: string;
  hours: string;
  minutes: string;
  period?: string;
}

export interface BaseTimePickerProps {
  /** 12-hour / 24-hour clock format @default "24h" */
  format?: "12h" | "24h";
  /** Step interval for minutes @default 5 */
  minuteStep?: number;
  /** Additional class name */
  className?: string;
  /** Accessible column and range labels */
  labels: TimePickerLabels;
}

export type SingleTimePickerProps = BaseTimePickerProps & {
  /** Single time selection mode @default false */
  range?: false;
  /** Time string */
  value?: string;
  /** onChange handler for time changes */
  onChange?: (_time: string) => void;
};

export type RangeTimePickerProps = BaseTimePickerProps & {
  /** Range selection mode */
  range: true;
  /** Start/end time range */
  value?: TimeRangeValue;
  /** onChange handler for time range changes */
  onChange?: (_timeRange: TimeRangeValue) => void;
};

export type TimePickerProps = SingleTimePickerProps | RangeTimePickerProps;

const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const HOURS = {
  "12h": options(Array.from({ length: 12 }, (_, i) => pad(i + 1))),
  "24h": options(Array.from({ length: 24 }, (_, i) => pad(i))),
};
const PERIODS = options(["AM", "PM"]);

export function TimePicker(props: TimePickerProps) {
  const { format: fmt = "24h", minuteStep = 5, className, labels } = props;
  const [part, setPart] = useState<0 | 1>(0);
  const [draft, setDraft] = useState<Pair>(() => {
    const now = nowMinutes();
    return [now, (now + 120) % DAY];
  });

  const step = Math.max(1, Math.min(30, minuteStep));
  const minuteOptions = useMemo(
    () => options(Array.from({ length: Math.ceil(60 / step) }, (_, i) => pad(i * step))),
    [step]
  );

  const parsed = parsePair(props.value, draft);
  const times: Pair = [
    (Math.round(parsed[0] / step) * step) % DAY,
    (Math.round(parsed[1] / step) * step) % DAY,
  ];
  const t = times[part];
  const h24 = Math.floor(t / 60);
  const m = t % 60;
  const is12 = fmt === "12h";
  const pm = h24 >= 12;

  const commit = (value: number) => {
    const next: Pair = part ? [times[0], value] : [value, times[1]];
    const [start, end] = next.map((x) => formatTime(x, fmt));
    setDraft(next);
    if (props.range) props.onChange?.({ start, end });
    else props.onChange?.(start);
  };

  const columns: WheelPickerColumn<string>[] = [
    {
      key: "hours",
      ariaLabel: labels.hours,
      loop: true,
      value: pad(is12 ? h24 % 12 || 12 : h24),
      options: HOURS[fmt],
      onChange: (h) => commit((is12 ? (+h % 12) + (pm ? 12 : 0) : +h) * 60 + m),
    },
    {
      key: "minutes",
      ariaLabel: labels.minutes,
      loop: true,
      value: pad(m),
      options: minuteOptions,
      onChange: (min) => commit(h24 * 60 + +min),
    },
  ];
  if (is12) {
    columns.push({
      key: "period",
      ariaLabel: labels.period ?? "AM/PM",
      value: pm ? "PM" : "AM",
      options: PERIODS,
      onChange: (p) => commit((t % 720) + (p === "PM" ? 720 : 0)),
    });
  }

  if (!props.range) {
    return <WheelPicker columns={columns} separator=":" className={className} />;
  }

  return (
    <div className={cn(styles.container, className)}>
      <header className={styles.rangeHeader} role="group" aria-label={labels.rangeGroup}>
        {([0, 1] as const).map((index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <span className={styles.rangeArrow} aria-hidden="true">
                →
              </span>
            )}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={part === index}
              className={styles.rangeButton}
              onClick={() => setPart(index)}
              title={index === 0 ? labels.start : labels.end}>
              {formatTime(times[index], fmt)}
            </Button>
          </React.Fragment>
        ))}
      </header>

      <WheelPicker columns={columns} separator=":" />
    </div>
  );
}
