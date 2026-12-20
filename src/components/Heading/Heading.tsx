import React from "react";
import styles from "./Heading.module.css";
import { cn } from "../../utils/cn";

export interface HeadingProps extends Omit<React.ComponentPropsWithRef<"h1">, "color"> {
  /** Semantic heading level (h1–h6) @default 2 */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Colour override */
  color?: string;
}

export function Heading({
  level = 2,
  color,
  children,
  className,
  style,
  ref,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  return React.createElement(
    Tag,
    {
      ref,
      className: cn(styles.heading, styles[`h${level}`], className),
      style: color ? { ...style, color } : style,
      ...props,
    },
    children
  );
}
