import React from "react";
import styles from "./Text.module.css";
import { cn } from "../../utils/cn";

export interface TextProps extends React.ComponentPropsWithRef<"p"> {
  /** Font size @default "md" */
  size?: "sm" | "md" | "lg";
  /** Colour accent @default "default" */
  variant?: "muted" | "default";
}

export function Text({
  size = "md",
  variant = "default",
  children,
  className,
  ref,
  ...props
}: TextProps) {
  return (
    <p ref={ref} className={cn(styles.text, styles[size], styles[variant], className)} {...props}>
      {children}
    </p>
  );
}
