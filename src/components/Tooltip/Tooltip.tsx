import React from "react";
import styles from "./Tooltip.module.css";
import { cn } from "../../utils/cn";

export interface TooltipProps {
  /** Tooltip content */
  content: React.ReactNode;
  /** Trigger element */
  children: React.ReactElement;
  /** Placement relative to the trigger @default "top" */
  position?: "top" | "bottom" | "left" | "right";
  /** Additional class name for the wrapper */
  className?: string;
}

export function Tooltip({ content, children, position = "top", className }: TooltipProps) {
  return (
    <div className={cn(styles.container, className)}>
      {children}
      <div className={cn(styles.tooltip, styles[position])} role="tooltip">
        {content}
      </div>
    </div>
  );
}
