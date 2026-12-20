import React from "react";
import styles from "./Timeline.module.css";
import { cn } from "../../utils/cn";
import { FiCheck } from "react-icons/fi";

export interface TimelineProps extends React.ComponentPropsWithRef<"ol"> {
  /** Current  step (1-based; 0 = none started) @default 0 */
  currentStep?: number;
  /** Total number of steps @default 0 */
  totalSteps?: number;
}

export function Timeline({
  children,
  currentStep = 0,
  totalSteps = 0,
  className,
  ref,
  ...props
}: TimelineProps) {
  const progress =
    totalSteps > 0 ? Math.min(100, Math.max(0, (currentStep / totalSteps) * 100)) : 0;

  return (
    <ol
      ref={ref}
      className={cn(styles.timeline, className)}
      style={{ "--progress-width": `${progress}%` } as React.CSSProperties}
      {...props}>
      {children}
    </ol>
  );
}

export interface TimelineItemProps extends React.ComponentPropsWithRef<"li"> {
  /** Step title */
  title: string;
  /** Step subtitle */
  subtitle?: string;
  /** Highlight current active step @default false */
  active?: boolean;
  /** Mark step completed @default false */
  completed?: boolean;
  /** Current step is a warning/alert @default false */
  isAlert?: boolean;
  /** Current step is an error @default false */
  isError?: boolean;
  /** Custom icon for step */
  icon?: React.ReactNode;
}

export function TimelineItem({
  title,
  subtitle,
  active,
  completed,
  isAlert,
  isError,
  icon,
  className,
  ref,
  ...props
}: TimelineItemProps) {
  const nodeIcon =
    icon !== undefined ? (
      icon
    ) : isAlert ? null : completed || active ? (
      <FiCheck size={16} strokeWidth={3} />
    ) : null;

  return (
    <li
      ref={ref}
      className={cn(
        styles.item,
        active && styles.active,
        completed && styles.completed,
        isAlert && styles.alert,
        isError && styles.error,
        className
      )}
      {...props}>
      <div className={styles.node}>{nodeIcon}</div>
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
    </li>
  );
}
