import React from "react";
import styles from "./Stack.module.css";
import { cn } from "../../utils/cn";

export interface StackProps extends React.ComponentPropsWithRef<"div"> {
  /** Flex direction @default "column" */
  direction?: "row" | "column";
  /** Spacing between children @default "md" */
  gap?: "sm" | "md" | "lg" | "none";
  /** Axis alignment */
  align?: "start" | "center" | "end" | "stretch";
  /** Axis justification */
  justify?: "start" | "center" | "end" | "between" | "around";
  /** Allow items to wrap onto multiple lines @default false */
  wrap?: boolean;
}

export function Stack({
  children,
  direction = "column",
  gap = "md",
  align,
  justify,
  wrap,
  className,
  ref,
  ...props
}: StackProps) {
  return (
    <div
      ref={ref}
      className={cn(
        styles.stack,
        styles[`dir-${direction}`],
        styles[`gap-${gap}`],
        align && styles[`align-${align}`],
        justify && styles[`justify-${justify}`],
        wrap && styles.wrap,
        className
      )}
      {...props}>
      {children}
    </div>
  );
}
