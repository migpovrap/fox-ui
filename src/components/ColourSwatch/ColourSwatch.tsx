import { ComponentPropsWithRef, Ref } from "react";
import styles from "./ColourSwatch.module.css";
import { cn } from "../../utils/cn";

export interface ColourSwatchProps extends Omit<ComponentPropsWithRef<"button">, "ref"> {
  colour: string;
  active?: boolean;
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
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
