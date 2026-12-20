import { ComponentPropsWithRef, Ref } from "react";
import styles from "./ColourSwatch.module.css";
import { cn } from "../../utils/cn";

export interface ColourSwatchProps extends Omit<ComponentPropsWithRef<"button">, "ref"> {
  /** CSS colour value */
  colour: string;
  /** Highlight as current selected @default false */
  active?: boolean;
  /** Dimension @default "md" */
  size?: "sm" | "md" | "lg";
  /** Accessible label for interactive swatches */
  ariaLabel?: string;
  /** Ref forwarded to the underlying button or span element */
  ref?: Ref<HTMLButtonElement | HTMLSpanElement>;
}

export function ColourSwatch({
  colour,
  active,
  size = "md",
  onClick,
  className,
  style,
  ariaLabel,
  title,
  ref,
  ...props
}: ColourSwatchProps) {
  const classes = cn(styles.swatch, styles[size], active && styles.active, className);
  const mergedStyle = { ...style, backgroundColor: colour };
  const label = ariaLabel || colour;

  if (!onClick)
    return (
      <span
        ref={ref as Ref<HTMLSpanElement>}
        role="img"
        aria-label={label}
        title={title}
        className={classes}
        style={mergedStyle}
      />
    );

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      className={classes}
      style={mergedStyle}
      onClick={onClick}
      aria-label={label}
      title={title}
      {...props}
    />
  );
}
