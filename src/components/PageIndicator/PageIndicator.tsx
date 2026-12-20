import React from "react";
import styles from "./PageIndicator.module.css";
import { cn } from "../../utils/cn";

export interface PageIndicatorLabels {
  navigation: string;
  page: (_page: number) => string;
}

export interface PageIndicatorProps extends Omit<React.ComponentPropsWithRef<"div">, "onSelect"> {
  /** Total number of pages */
  count: number;
  /** Active page index (0 to x) */
  activeIndex: number;
  /** Handler when a page dot is clicked */
  onSelect?: (_index: number) => void;
  /** Accessible navigation and dot labels */
  labels: PageIndicatorLabels;
}

export function PageIndicator({
  count,
  activeIndex,
  onSelect,
  labels,
  className,
  ref,
  ...props
}: PageIndicatorProps) {
  if (count <= 0) return null;

  const pages = Array.from({ length: count }, (_, i) => i);

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={labels.navigation}
      className={cn(styles.dots, className)}
      {...props}>
      {pages.map((page) => {
        const isActive = page === activeIndex;
        return (
          <button
            key={`page-dot-${page}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={labels.page(page + 1)}
            className={cn(styles.dot, isActive && styles.dotActive, !onSelect && styles.readonly)}
            onClick={() => onSelect?.(page)}
          />
        );
      })}
    </div>
  );
}
