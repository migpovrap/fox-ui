"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import styles from "./Drawer.module.css";
import { cn } from "../../utils/cn";
import { FiX } from "react-icons/fi";

export type DrawerPosition = "left" | "right";
export type DrawerSize = "sm" | "md" | "lg" | "xl" | "auto";

export interface DrawerHeaderProps extends Omit<React.ComponentPropsWithRef<"header">, "title"> {
  /** Title */
  title?: React.ReactNode;
  /** Subtitle (optional) */
  subtitle?: React.ReactNode;
  /** Badge on the header (optional) */
  badge?: React.ReactNode;
  /** onClick handler for the close button */
  onClose?: () => void;
  /** Show the close button when onClose is provided @default true */
  showCloseButton?: boolean;
  /** Accessible label for the close button */
  closeLabel: string;
}

export function DrawerHeader({
  children,
  title,
  subtitle,
  badge,
  onClose,
  showCloseButton = true,
  className,
  closeLabel,
  ref,
  ...props
}: DrawerHeaderProps) {
  return (
    <header ref={ref} className={cn(styles.header, className)} {...props}>
      {title || subtitle || badge ? (
        <div className={styles.headerTitleGroup}>
          <div className={styles.titleRow}>
            {title &&
              (typeof title === "string" ? <h2 className={styles.title}>{title}</h2> : title)}
            {badge}
          </div>
          {subtitle &&
            (typeof subtitle === "string" ? (
              <p className={styles.subtitle}>{subtitle}</p>
            ) : (
              subtitle
            ))}
        </div>
      ) : (
        children
      )}

      {showCloseButton && onClose && (
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label={closeLabel}
          type="button">
          <FiX size={20} />
        </button>
      )}
    </header>
  );
}

export type DrawerBodyProps = React.ComponentPropsWithRef<"div">;

export function DrawerBody({ children, className, ref, ...props }: DrawerBodyProps) {
  return (
    <div ref={ref} className={cn(styles.body, "ui-scrollbar", className)} {...props}>
      {children}
    </div>
  );
}

export type DrawerFooterProps = React.ComponentPropsWithRef<"footer">;

export function DrawerFooter({ children, className, ref, ...props }: DrawerFooterProps) {
  return (
    <footer ref={ref} className={cn(styles.footer, className)} {...props}>
      {children}
    </footer>
  );
}

export interface DrawerProps {
  /** Controls whether the drawer is open */
  open: boolean;
  /** Called when the drawer requests to close */
  onClose: () => void;
  /** Title */
  title?: React.ReactNode;
  /** Subtitle (optional) */
  subtitle?: React.ReactNode;
  /** Badge on the header (optional) */
  badge?: React.ReactNode;
  /** Drawer contents */
  children: React.ReactNode;
  /** Position from which the drawer slides @default "right" */
  position?: DrawerPosition;
  /** Drawer width preset @default "md" */
  size?: DrawerSize;
  /** Additional class name for the drawer panel */
  className?: string;
  /** Accessible label for the close button */
  closeLabel: string;
  /** Close when clicking the backdrop @default true */
  closeOnBackdropClick?: boolean;
}

export function DrawerRoot({
  open,
  onClose,
  title,
  subtitle,
  badge,
  children,
  position = "right",
  size = "md",
  className,
  closeLabel,
  closeOnBackdropClick = true,
}: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const target = useSyncExternalStore(
    (onStoreChange) => {
      const sync = () => onStoreChange();
      const observer = new MutationObserver(sync);
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });
      return () => observer.disconnect();
    },
    () => {
      const openDialogs = document.querySelectorAll("dialog[open]");
      return openDialogs[openDialogs.length - 1] ?? document.body;
    },
    () => null
  );

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Close on backdrop click
  const handleBackdropClick = (event: React.MouseEvent) => {
    if (closeOnBackdropClick && event.target === overlayRef.current) {
      event.stopPropagation();
      onClose();
    }
  };

  if (!open || !target) return null;

  const hasDefaultHeader = Boolean(title || subtitle || badge);

  return createPortal(
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog">
      <aside
        className={cn(styles.drawer, styles[position], styles[size], className)}
        ref={drawerRef}
        aria-label={typeof title === "string" ? title : undefined}
        onClick={(event) => event.stopPropagation()}>
        {hasDefaultHeader && (
          <DrawerHeader
            title={title}
            subtitle={subtitle}
            badge={badge}
            onClose={onClose}
            closeLabel={closeLabel}
          />
        )}
        {children}
      </aside>
    </div>,
    target
  );
}

export const Drawer = Object.assign(DrawerRoot, {
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter,
});
