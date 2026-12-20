"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "../../utils/cn";
import { ITEM_ANGLE, mod, useDrum } from "../../utils/useDrum";
import styles from "./WheelPicker.module.css";

export interface WheelPickerOption<T extends string | number = string | number> {
  value: T;
  label: string;
}

export interface WheelPickerColumn<T extends string | number = string | number> {
  key: string;
  ariaLabel: string;
  options: readonly WheelPickerOption<T>[];
  value: T;
  onChange: (_value: T) => void;
  width?: number | string;
  loop?: boolean;
}

export interface WheelPickerProps<T extends string | number = string | number> {
  /** Column definitions for each scrollable drum */
  columns: readonly WheelPickerColumn<T>[];
  /** Separator between columns (optional) */
  separator?: React.ReactNode;
  /** Additional class name */
  className?: string;
}

const OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

function WheelColumn<T extends string | number>({ column }: { column: WheelPickerColumn<T> }) {
  const { options, value, onChange, loop = false, ariaLabel, width } = column;
  const count = options.length;
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const reportedRef = useRef(value);

  const { rotation, elRef, goTo, follow, wasDragged, handlers } = useDrum(index, {
    count,
    loop,
    onSnap: (i) => {
      const option = options[i];
      if (!option) return;
      reportedRef.current = option.value;
      onChange(option.value);
    },
  });

  useEffect(() => {
    if (value === reportedRef.current) return;
    reportedRef.current = value;
    const next = options.findIndex((option) => option.value === value);
    if (next !== -1) follow(next);
  }, [value, options, follow]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const page = Math.min(5, Math.floor(count / 2));
    const targets: Record<string, number | undefined> = {
      ArrowUp: index + 1,
      ArrowDown: index - 1,
      PageUp: index + page,
      PageDown: index - page,
      Home: 0,
      End: count - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = loop ? mod(target, count) : Math.max(0, Math.min(count - 1, target));
    if (next !== index) goTo(next, 180);
  };

  const centre = Math.round(rotation / ITEM_ANGLE);

  return (
    <div
      ref={elRef}
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={index}
      aria-valuetext={options[index]?.label}
      className={styles.column}
      data-fixed={width !== undefined || undefined}
      style={width !== undefined ? { inlineSize: width } : undefined}
      onKeyDown={onKeyDown}
      {...handlers}>
      {OFFSETS.map((offset) => {
        const slot = centre + offset;
        const rotX = rotation - slot * ITEM_ANGLE;
        if ((!loop && (slot < 0 || slot >= count)) || Math.abs(rotX) > 85) return null;
        const option = options[mod(slot, count)];
        if (!option) return null;
        return (
          <button
            key={slot}
            type="button"
            tabIndex={-1}
            className={styles.item}
            data-active={Math.abs(rotX) < ITEM_ANGLE / 2 || undefined}
            style={{ "--rot": `${rotX}deg` } as React.CSSProperties}
            onClick={() => {
              if (!wasDragged()) goTo(mod(slot, count));
            }}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function WheelPicker<T extends string | number>({
  columns,
  separator,
  className,
}: WheelPickerProps<T>) {
  return (
    <div className={cn(styles.wheelPicker, className)}>
      {columns.map((column, idx) => (
        <React.Fragment key={column.key}>
          {idx > 0 && separator && (
            <span className={styles.separator} aria-hidden="true">
              {separator}
            </span>
          )}
          <WheelColumn column={column} />
        </React.Fragment>
      ))}
    </div>
  );
}
