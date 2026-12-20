"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  addMonths,
  addYears,
  format,
  getDay,
  getDaysInMonth,
  isAfter,
  isBefore,
  isSameDay,
  setMonth,
  setYear,
  startOfDay,
  startOfMonth,
  type Locale,
} from "date-fns";
import { FiChevronDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Button } from "../Button/Button";
import { Popover } from "../Popover/Popover";
import { WheelPicker } from "../WheelPicker/WheelPicker";
import { cn } from "../../utils/cn";
import { useControllableState } from "../../utils/useControllableState";
import { useMediaQuery } from "../../utils/useMediaQuery";
import styles from "./Calendar.module.css";

export type CalendarDateRange = {
  /** Start date */
  from: Date | undefined;
  /** End date */
  to?: Date | undefined;
};

interface CalendarBaseProps {
  /** date-fns locale */
  locale?: Locale;
  /** First day of week (0 = Sun ... 6 = Sat) @default from locale / 1 */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Controlled visible month */
  month?: Date;
  /** Initial month @default today */
  defaultMonth?: Date;
  /** Called when visible month changes */
  onMonthChange?: (_month: Date) => void;
  /** Earliest selectable year @default year - 50 */
  fromYear?: number;
  /** Latest selectable year @default year + 10 */
  toYear?: number;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Disabled dates or predicate */
  disabled?: readonly Date[] | ((_date: Date) => boolean);
  /** Mobile picker close button label @default "Close" */
  closeLabel?: string;
  /** Root element class name */
  className?: string;
  /** Root element inline styles */
  style?: React.CSSProperties;
  /** Ref to root container */
  ref?: React.Ref<HTMLDivElement>;
}

export type CalendarSingleProps = CalendarBaseProps & {
  /** Single date or date-range selection @default "single" */
  mode?: "single";
  /** Controlled selected value */
  selected?: Date;
  /** Initial uncontrolled value */
  defaultSelected?: Date;
  /** Called when selection changes */
  onSelect?: (_date: Date | undefined) => void;
};

export type CalendarRangeProps = CalendarBaseProps & {
  /** Single date or date-range selection */
  mode: "range";
  /** Controlled selected range */
  selected?: CalendarDateRange;
  /** Initial uncontrolled range */
  defaultSelected?: CalendarDateRange;
  /** Called when range selection changes */
  onSelect?: (_range: CalendarDateRange | undefined) => void;
};

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

type Value = Date | CalendarDateRange | undefined;
type Drag = { anchor: Date; current: Date; moved: boolean; completes: boolean };
type Item = { value: number; label: string };

const PAGE = 12;

const has = (dates: readonly Date[], date: Date) => dates.some((d) => isSameDay(d, date));

const order = (a: Date, b: Date) =>
  isBefore(startOfDay(b), startOfDay(a)) ? { from: b, to: a } : { from: a, to: b };

function rangePosition(date: Date, range?: CalendarDateRange) {
  const { from, to } = range ?? {};
  if (!from) return null;
  if (!to || isSameDay(from, to)) return isSameDay(date, from) ? "single" : null;
  if (isSameDay(date, from)) return "start";
  if (isSameDay(date, to)) return "end";
  return isAfter(date, from) && isBefore(date, to) ? "middle" : null;
}

function PickerGrid({
  items,
  selected,
  today,
  label,
  onSelect,
}: {
  items: Item[];
  selected: number;
  today?: number;
  label: string;
  onSelect: (_value: number) => void;
}) {
  return (
    <div className={cn(styles.pickerGrid, styles.fadeIn)} role="grid" aria-label={label}>
      {items.map(({ value, label: itemLabel }) => {
        const state = value === selected ? "filled" : value === today ? "today" : undefined;
        return (
          <button
            key={value}
            type="button"
            role="gridcell"
            aria-selected={value === selected}
            data-state={state}
            className={styles.pickerCell}
            onClick={() => onSelect(value)}>
            {itemLabel}
          </button>
        );
      })}
    </div>
  );
}

export function Calendar(props: CalendarProps) {
  const {
    locale,
    weekStartsOn: weekStartsOnProp,
    month,
    defaultMonth,
    onMonthChange,
    fromYear: fromYearProp,
    toYear: toYearProp,
    minDate,
    maxDate,
    disabled,
    closeLabel = "Close",
    className,
    style,
    ref,
  } = props;
  const weekStartsOn = weekStartsOnProp ?? locale?.options?.weekStartsOn ?? 1;
  const mode = props.mode ?? "single";
  const today = useMemo(() => startOfDay(new Date()), []);
  const fromYear = fromYearProp ?? today.getFullYear() - 50;
  const toYear = toYearProp ?? today.getFullYear() + 10;
  const isMobile = useMediaQuery("(max-width: 48rem)");

  const [grid, setGrid] = useState<"months" | "years" | null>(null);
  const [yearPage, setYearPage] = useState(fromYear);
  const [wheelOpen, setWheelOpen] = useState(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [hovered, setHovered] = useState<Date | null>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<Value>(undefined);

  const [visible = startOfMonth(today), setVisible] = useControllableState<Date>({
    prop: month ? startOfMonth(month) : undefined,
    defaultProp: startOfMonth(defaultMonth ?? today),
    onChange: onMonthChange,
  });
  const [value, setValue] = useControllableState<Value>({
    prop: props.selected,
    defaultProp: props.defaultSelected,
    onChange: props.onSelect as (_value: Value) => void,
  });
  const single = mode === "single" ? (value as Date | undefined) : undefined;
  const range = mode === "range" ? (value as CalendarDateRange | undefined) : undefined;

  const year = visible.getFullYear();
  const monthIndex = visible.getMonth();
  const firstCol = ((getDay(visible) - weekStartsOn + 7) % 7) + 1;

  const isDisabled = useCallback(
    (d: Date) =>
      (!!minDate && isBefore(d, startOfDay(minDate))) ||
      (!!maxDate && isAfter(d, startOfDay(maxDate))) ||
      (typeof disabled === "function" ? disabled(d) : !!disabled && has(disabled, d)),
    [minDate, maxDate, disabled]
  );

  const dragRange = drag ? order(drag.anchor, drag.current) : null;
  const shownRange =
    dragRange ?? (range?.from && !range.to && hovered ? order(range.from, hovered) : range);
  const dragResult = !drag
    ? undefined
    : drag.moved || drag.completes
      ? order(drag.anchor, drag.current)
      : { from: drag.current };

  useEffect(() => {
    resultRef.current = dragResult;
  });

  const dragging = drag !== null;
  useEffect(() => {
    if (!dragging) return;
    const commit = () => {
      setValue(resultRef.current);
      setDrag(null);
    };
    window.addEventListener("pointerup", commit, { once: true });
    return () => window.removeEventListener("pointerup", commit);
  }, [dragging, setValue]);

  const press = (date: Date, e: React.PointerEvent) => {
    if (e.button !== 0 || isDisabled(date)) return;
    e.preventDefault();
    const { from, to } = range ?? {};
    const grabbed =
      from && to
        ? isSameDay(date, from)
          ? to
          : isSameDay(date, to)
            ? from
            : undefined
        : undefined;
    setDrag({
      anchor: grabbed ?? date,
      current: date,
      moved: false,
      completes: Boolean(grabbed || (from && !to)),
    });
  };

  const enter = (date: Date) => {
    if (isDisabled(date)) return;
    setHovered(date);
    if (drag && !isSameDay(drag.current, date))
      setDrag({ ...drag, current: date, moved: !isSameDay(date, drag.anchor) });
  };

  const monthItems: Item[] = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) => ({
        value: m,
        label: format(new Date(2026, m, 1), "LLLL", { locale }),
      })),
    [locale]
  );
  const yearItems: Item[] = useMemo(
    () =>
      Array.from({ length: Math.max(0, toYear - fromYear + 1) }, (_, i) => ({
        value: fromYear + i,
        label: String(fromYear + i),
      })),
    [fromYear, toYear]
  );
  const title = `${monthItems[monthIndex].label} ${year}`;

  const lastYearPage = Math.max(fromYear, toYear - PAGE + 1);
  const move = (dir: 1 | -1) => {
    if (grid === "years")
      setYearPage((p) => Math.min(lastYearPage, Math.max(fromYear, p + dir * PAGE)));
    else setVisible(grid ? addYears(visible, dir) : addMonths(visible, dir));
  };
  const canMove = (dir: 1 | -1) => {
    const [pos, min, max] =
      grid === "years"
        ? [yearPage, fromYear, lastYearPage]
        : grid === "months"
          ? [year, fromYear, toYear]
          : [year * 12 + monthIndex, fromYear * 12, toYear * 12 + 11];
    return dir < 0 ? pos > min : pos < max;
  };
  const toggleGrid = (next: "months" | "years") => {
    setYearPage(
      Math.max(
        fromYear,
        Math.min(lastYearPage, Math.floor((year - fromYear) / PAGE) * PAGE + fromYear)
      )
    );
    setGrid(grid === next ? null : next);
  };

  const nav = (dir: 1 | -1) => (
    <Button
      type="button"
      variant="ghost"
      color="primary"
      size="icon"
      disabled={!canMove(dir)}
      aria-label={dir < 0 ? "Previous" : "Next"}
      onClick={() => move(dir)}>
      {dir < 0 ? (
        <FiChevronLeft size={20} strokeWidth={2.5} />
      ) : (
        <FiChevronRight size={20} strokeWidth={2.5} />
      )}
    </Button>
  );

  return (
    <div
      ref={ref}
      className={cn(styles.calendar, className)}
      data-dragging={dragging || undefined}
      style={style}
      aria-label="Calendar">
      <header className={styles.header}>
        {nav(-1)}
        <div ref={captionRef} className={styles.caption}>
          {isMobile ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={wheelOpen}
              data-active={wheelOpen || undefined}
              className={styles.captionTrigger}
              onClick={() => setWheelOpen(true)}>
              {title}
              <FiChevronDown
                size={15}
                strokeWidth={2.5}
                className={styles.chevron}
                data-open={wheelOpen || undefined}
              />
            </Button>
          ) : (
            (["months", "years"] as const).map((g) => (
              <Button
                key={g}
                type="button"
                variant="ghost"
                size="sm"
                aria-expanded={grid === g}
                data-active={grid === g || undefined}
                className={styles.captionTrigger}
                onClick={() => toggleGrid(g)}>
                {g === "months" ? monthItems[monthIndex].label : year}
              </Button>
            ))
          )}
        </div>
        {nav(1)}
      </header>

      {grid === "months" && (
        <PickerGrid
          key="months"
          items={monthItems}
          selected={monthIndex}
          today={year === today.getFullYear() ? today.getMonth() : undefined}
          label={title}
          onSelect={(m) => {
            setVisible(setMonth(visible, m));
            setGrid(null);
          }}
        />
      )}
      {grid === "years" && (
        <PickerGrid
          key={`years-${yearPage}`}
          items={yearItems.slice(yearPage - fromYear, yearPage - fromYear + PAGE)}
          selected={year}
          today={today.getFullYear()}
          label={title}
          onSelect={(y) => {
            setVisible(setYear(visible, y));
            setGrid(null);
          }}
        />
      )}

      {!grid && (
        <>
          <div className={styles.weekdays} role="row">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={(weekStartsOn + i) % 7} className={styles.weekday} role="columnheader">
                {format(new Date(2026, 0, 4 + ((weekStartsOn + i) % 7)), "EEE", { locale }).replace(
                  /\.$/,
                  ""
                )}
              </div>
            ))}
          </div>

          <div className={cn(styles.grid, styles.fadeIn)} key={visible.toISOString()} role="grid">
            {Array.from({ length: getDaysInMonth(visible) }, (_, i) => {
              const date = new Date(year, monthIndex, i + 1);
              const position = mode === "range" ? rangePosition(date, shownRange) : null;
              const isSingle = !!single && isSameDay(single, date);
              const state = isSingle
                ? "outline"
                : position === "middle"
                  ? "middle"
                  : position
                    ? "filled"
                    : isSameDay(date, today)
                      ? "today"
                      : undefined;

              return (
                <button
                  key={i + 1}
                  type="button"
                  role="gridcell"
                  disabled={isDisabled(date)}
                  aria-selected={isSingle || position !== null}
                  data-col={i === 0 && firstCol > 1 ? firstCol : undefined}
                  data-range={position === "start" || position === "end" ? position : undefined}
                  data-state={state}
                  onPointerDown={mode === "single" ? undefined : (e) => press(date, e)}
                  onClick={
                    mode === "single" ? () => setValue(isSingle ? undefined : date) : undefined
                  }
                  onPointerEnter={() => enter(date)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(date)}
                  onBlur={() => setHovered(null)}
                  className={styles.day}
                  aria-label={date.toLocaleDateString(locale?.code, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </>
      )}

      {isMobile && (
        <Popover
          isOpen={wheelOpen}
          onClose={() => setWheelOpen(false)}
          anchorRef={captionRef}
          width="max-content"
          mobileDrawerTitle={title}
          closeLabel={closeLabel}>
          <WheelPicker
            columns={[
              {
                key: "month",
                ariaLabel: "Month",
                width: 140,
                loop: true,
                value: monthIndex,
                options: monthItems,
                onChange: (m) => setVisible(setMonth(visible, m)),
              },
              {
                key: "year",
                ariaLabel: "Year",
                width: 88,
                value: year,
                options: yearItems,
                onChange: (y) => setVisible(setYear(visible, y)),
              },
            ]}
          />
        </Popover>
      )}
    </div>
  );
}
