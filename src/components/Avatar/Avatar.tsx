import React from "react";
import styles from "./Avatar.module.css";
import { cn } from "../../utils/cn";

export interface AvatarProps extends React.ComponentPropsWithRef<"div"> {
  /** Avatar dimensions @default "md" */
  size?: "sm" | "md" | "lg";
  /** Fallback text or initials shown when no image is provided (2 characters) */
  fallback: string;
  /** Avatar image (optional) */
  image?: React.ReactNode;
}

export function Avatar({ image, fallback, size = "md", className, ref, ...props }: AvatarProps) {
  return (
    <div ref={ref} className={cn(styles.avatar, styles[size], className)} {...props}>
      {image ? image : <span className={styles.fallback}>{fallback.slice(0, 2)}</span>}
    </div>
  );
}
