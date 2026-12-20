import React from "react";
import { cn } from "../../utils/cn";
import styles from "./FloatingActionBar.module.css";

export interface FloatingActionBarProps extends Omit<
  React.ComponentPropsWithRef<"aside">,
  "children"
> {
  /** Selection count text */
  countText: React.ReactNode;
  /** Action button */
  action: React.ReactNode;
  /** Accessible region label */
  ariaLabel: string;
}

export function FloatingActionBar({
  countText,
  action,
  ariaLabel,
  className,
  ref,
  ...props
}: FloatingActionBarProps) {
  return (
    <aside
      ref={ref}
      role="toolbar"
      aria-label={ariaLabel}
      className={cn(styles.floatingPill, className)}
      {...props}>
      <span className={styles.pillCount}>{countText}</span>
      {action}
    </aside>
  );
}
