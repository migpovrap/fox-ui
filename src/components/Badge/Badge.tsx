import React from "react";
import styles from "./Badge.module.css";
import { cn } from "../../utils/cn";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "outline";

export interface BadgeProps extends React.ComponentPropsWithRef<"span"> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  colour?: string;
  size?: "sm" | "md";
  removable?: boolean;
  onRemove?: (_event: React.MouseEvent<HTMLButtonElement>) => void;
  removeAriaLabel?: string;
  className?: string;
}

export function Badge({
  children,
  variant = "primary",
  colour,
  size = "md",
  removable,
  onRemove,
  removeAriaLabel = "Remove",
  className,
  style,
  ref,
  ...props
}: BadgeProps) {
  const customStyle = colour
    ? {
        ...style,
        backgroundColor: variant === "outline" ? "transparent" : colour,
        borderColor: variant === "outline" ? colour : undefined,
        color: variant === "outline" ? colour : "var(--ui-text-on-colour)",
      }
    : style;

  return (
    <span
      ref={ref}
      className={cn(styles.badge, styles[variant], styles[size], className)}
      style={customStyle}
      {...props}>
      {children}
      {removable && (
        <button
          type="button"
          aria-label={removeAriaLabel}
          className={styles.removeBtn}
          onClick={(event) => {
            event.stopPropagation();
            onRemove?.(event);
          }}>
          &times;
        </button>
      )}
    </span>
  );
}
