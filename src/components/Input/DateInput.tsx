"use client";

import React, { useState, useRef } from "react";
import { Calendar } from "../Calendar/Calendar";
import { Popover } from "../Popover/Popover";
import { format, parse, isValid } from "date-fns";
import type { Locale } from "date-fns";
import { FaRegCalendarAlt } from "react-icons/fa";
import { cn } from "../../utils/cn";
import styles from "./DateInput.module.css";

export interface DateInputProps {
  /** Selected date */
  value?: Date;
  /** onChange handler called for date changes */
  onChange?: (_date?: Date) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Title for the mobile drawer */
  mobileDrawerTitle: string;
  /** Accessible label for the close button */
  closeLabel: string;
  /** date-fns locale */
  locale: Locale;
  /** date-fns format string @default "P" */
  dateFormat?: string;
  /** Additional class name */
  className?: string;
  /** Disable the date input @default false */
  disabled?: boolean;
  /** Render the calendar inline instead of in a popover @default false */
  inline?: boolean;
}

export function DateInput({
  value,
  onChange,
  placeholder = "",
  mobileDrawerTitle,
  closeLabel,
  locale,
  dateFormat = "dd/MM/yyyy",
  className,
  disabled,
  inline = false,
}: DateInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rawInputValue, setRawInputValue] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const formattedValue = value && isValid(value) ? format(value, dateFormat) : "";
  const inputValue = rawInputValue ?? formattedValue;

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const val = event.target.value;
    setRawInputValue(val);

    if (val.length === dateFormat.length) {
      const parsedDate = parse(val, dateFormat, new Date());
      if (isValid(parsedDate)) {
        if (onChange) onChange(parsedDate);
      }
    } else if (val === "") {
      if (onChange) onChange(undefined);
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (onChange) onChange(date);
    if (date && !inline) setIsOpen(false);
  };

  const calendarElement = (
    <Calendar mode="single" selected={value} onSelect={handleDateSelect} locale={locale} />
  );

  return (
    <div ref={containerRef} className={cn(styles.container, className)}>
      <div
        className={styles.wrapper}
        onClick={() => {
          if (!disabled) setIsOpen(true);
        }}>
        <input
          value={inputValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.input}
        />
        <FaRegCalendarAlt size={16} className={styles.icon} />
      </div>

      {inline ? (
        <div className={styles.inlineCalendar}>{calendarElement}</div>
      ) : (
        <Popover
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          anchorRef={containerRef}
          width="max-content"
          mobileDrawerTitle={mobileDrawerTitle}
          closeLabel={closeLabel}>
          <div className={styles.popoverCalendarWrapper}>{calendarElement}</div>
        </Popover>
      )}
    </div>
  );
}
