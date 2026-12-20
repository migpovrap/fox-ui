import type { ComponentPropsWithRef, ReactNode } from "react";
import styles from "./ProfileCard.module.css";
import { cn } from "../../utils/cn";

export interface ProfileCardProps extends Omit<ComponentPropsWithRef<"article">, "title"> {
  /** Profile title */
  title: ReactNode;
  /** Subtitle (optional) */
  subtitle?: ReactNode;
  /** Image element */
  image?: ReactNode;
  /** Action buttons on back of card */
  overlayActions?: ReactNode;
  /** Caption overlay for the media card */
  overlayCaption?: ReactNode;
}

export function ProfileCard({
  title,
  subtitle,
  image,
  overlayActions,
  overlayCaption,
  className,
  ref,
  ...props
}: ProfileCardProps) {
  const hasOverlay = Boolean(overlayActions || overlayCaption);

  return (
    <article ref={ref} className={cn(styles.container, className)} {...props}>
      <div className={styles.imageCard}>
        {image}

        {hasOverlay && (
          <div className={styles.overlay}>
            {overlayActions && <div className={styles.actions}>{overlayActions}</div>}
            {overlayCaption && <div className={styles.caption}>{overlayCaption}</div>}
          </div>
        )}
      </div>

      <h4 className={styles.title}>{title}</h4>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </article>
  );
}
