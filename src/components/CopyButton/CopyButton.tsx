"use client";

import React, { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { cn } from "../../utils/cn";
import styles from "./CopyButton.module.css";

export interface CopyButtonProps extends Omit<React.ComponentPropsWithRef<"button">, "onCopy"> {
  /** Text value copied to the clipboard on click */
  value: string;
  /** Accessible label when ready to copy */
  copyLabel: string;
  /** Accessible label shown after copying @default "Copied" */
  copiedLabel?: string;
  /** Button dimensions @default "md" */
  size?: "sm" | "md" | "lg";
  /** Visual style variant @default "ghost" */
  variant?: "solid" | "outline" | "ghost";
  /** Border radius shape @default "pill" */
  shape?: "default" | "pill";
  /** Duration in milliseconds to show the copied state @default 1800 */
  duration?: number;
  /** Called after text is copied to the clipboard */
  onCopy?: () => void;
}

const ICON_SIZES = { sm: 13, md: 15, lg: 17 } as const;

export function CopyButtonRoot({
  value,
  copyLabel,
  copiedLabel = "Copied",
  size = "md",
  variant = "ghost",
  shape = "pill",
  duration = 1800,
  onCopy,
  className,
  onClick,
  ref,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), duration);
  };

  const iconSize = ICON_SIZES[size];

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleClick}
      aria-label={copied ? copiedLabel : copyLabel}
      className={cn(
        styles.button,
        styles[size],
        styles[variant],
        styles[shape],
        copied && styles.copied,
        className
      )}
      {...props}>
      <span className={cn(styles.icon, copied ? styles.hidden : styles.visible)}>
        <FiCopy size={iconSize} />
      </span>
      <span className={cn(styles.icon, copied ? styles.visible : styles.hidden)}>
        <FiCheck size={iconSize} />
      </span>
    </button>
  );
}

export interface CopyButtonFieldProps extends Omit<
  React.ComponentPropsWithRef<"div">,
  "children" | "onCopy" | "prefix"
> {
  /** Text value displayed and copied to the clipboard */
  value: string;
  /** Terminal leading prompt or prefix (optional) */
  prefix?: React.ReactNode;
  /** Accessible label for copy */
  copyLabel: string;
  /** Accessible label shown after copying @default "Copied" */
  copiedLabel?: string;
  /** Button dimensions @default "md" */
  size?: "sm" | "md" | "lg";
  /** Button visual variant @default "ghost" */
  variant?: "solid" | "outline" | "ghost";
  /** Container & button shape @default "pill" */
  shape?: "default" | "pill";
  /** Animation duration for copied state (milliseconds) @default 1800 */
  duration?: number;
  /** onAction handler called when text is copied */
  onCopy?: () => void;
}

export function CopyButtonField({
  value,
  prefix,
  copyLabel,
  copiedLabel,
  size = "md",
  variant = "ghost",
  shape = "pill",
  duration,
  onCopy,
  className,
  ref,
  ...props
}: CopyButtonFieldProps) {
  return (
    <div
      ref={ref}
      className={cn(
        styles.field,
        shape === "pill" ? styles.fieldPill : styles.fieldDefault,
        className
      )}
      {...props}>
      {prefix ? <span className={styles.fieldPrefix}>{prefix}</span> : null}
      <code className={styles.fieldCode}>{value}</code>
      <CopyButtonRoot
        value={value}
        copyLabel={copyLabel}
        copiedLabel={copiedLabel}
        size={size}
        variant={variant}
        shape={shape}
        duration={duration}
        onCopy={onCopy}
      />
    </div>
  );
}

export const CopyButton = Object.assign(CopyButtonRoot, {
  Field: CopyButtonField,
});
