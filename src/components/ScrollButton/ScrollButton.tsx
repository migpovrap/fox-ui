"use client";

import React from "react";
import { FiArrowDown } from "react-icons/fi";
import { cn } from "../../utils/cn";
import styles from "./ScrollButton.module.css";

export interface ScrollButtonProps extends React.ComponentPropsWithRef<"button"> {
  /** Scroll target element DOM id */
  targetId?: string;
  /** Accessible label describing the scroll action */
  ariaLabel: string;
  /** Button size @default "md" */
  size?: "sm" | "md" | "lg";
  /** Icon colour @default "primary" */
  color?: "primary" | "neutral";
}

const ICON_SIZES = { sm: 18, md: 22, lg: 26 } as const;

export function ScrollButton({
  targetId,
  ariaLabel,
  size = "md",
  color = "primary",
  className,
  onClick,
  ref,
  ...props
}: ScrollButtonProps) {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={cn(styles.button, styles[size], styles[color], className)}
      {...props}>
      <span className={styles.icon}>
        <FiArrowDown size={ICON_SIZES[size]} />
      </span>
    </button>
  );
}
