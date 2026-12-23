import { ComponentPropsWithRef } from "react";
import styles from "./Button.module.css";
import { cn } from "../../utils/cn";
import { Spinner } from "../Spinner/Spinner";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonColor = "primary" | "secondary" | "neutral" | "danger" | "success" | "warning";

export type ButtonVariantOrColor = ButtonVariant | ButtonColor;

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  /** Button type variant @default "solid" */
  variant?: ButtonVariantOrColor;
  /** Button color @default "primary" */
  color?: ButtonColor;
  /** Button dimensions @default "md" */
  size?: "xs" | "sm" | "md" | "lg";
  /** Square icon-only button @default false */
  icon?: boolean;
  /** Border radius @default "default" */
  shape?: "default" | "pill";
  /** Show loading spinner and disable interaction @default false */
  loading?: boolean;
  /** Stretch button to fill container width @default false */
  fullWidth?: boolean;
}

const isColor = (val: string): val is ButtonColor =>
  ["primary", "secondary", "neutral", "danger", "success", "warning"].includes(val);

export function Button({
  children,
  variant = "solid",
  color,
  size = "md",
  icon = false,
  shape = "default",
  loading,
  fullWidth,
  className,
  disabled,
  ref,
  ...props
}: ButtonProps) {
  let resolvedVariant: ButtonVariant = "solid";
  let resolvedColor: ButtonColor = color || "primary";

  if (isColor(variant)) {
    resolvedColor = color || variant;
    resolvedVariant = "solid";
  } else if (variant === "solid" || variant === "outline" || variant === "ghost") {
    resolvedVariant = variant;
  }

  return (
    <button
      ref={ref}
      className={cn(
        styles.base,
        styles[`variant-${resolvedVariant}`],
        styles[`color-${resolvedColor}`],
        styles[`shape-${shape}`],
        styles[`size-${size}`],
        icon ? styles.icon : styles.padded,
        fullWidth && styles.fullWidth,
        className
      )}
      disabled={disabled || loading}
      {...props}>
      {loading && <Spinner size="sm" color="current" decorative />}
      {children}
    </button>
  );
}
