import React from "react";
import styles from "./Badge.module.css";
import { cn } from "../../utils/cn";

export type BadgeVariant =
  "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "neutral" | "outline";

export type BadgeProps = React.ComponentPropsWithRef<"span"> & {
  /** Badge text */
  children: React.ReactNode;
  /** Badge style variant @default "primary" */
  variant?: BadgeVariant;
  /** CSS color override */
  colour?: string;
  /** Badge size @default "md" */
  size?: "sm" | "md";
  /** onClick for the remove button */
  onRemove?: (_event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Root element class name */
  className?: string;
} & ({ removable?: false; removeLabel?: string } | { removable: true; removeLabel: string });

export function Badge({
  children,
  variant = "primary",
  colour,
  size = "md",
  removable,
  onRemove,
  removeLabel,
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
          aria-label={removeLabel}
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
