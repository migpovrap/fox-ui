"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Popover.module.css";
import { cn } from "../../utils/cn";
import { useIsHydrated } from "../../utils/useIsHydrated";
import { useMediaQuery } from "../../utils/useMediaQuery";
import { Modal } from "../Modal/Modal";

export interface PopoverProps {
  /** Popover open status */
  isOpen: boolean;
  /** onClose handler for close action */
  onClose: () => void;
  /** Ref to the trigger element for anchoring */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /** Explicit viewport coordinates for anchoring */
  anchorPoint?: { x: number; y: number } | null;
  /** Popover contents */
  children: React.ReactNode;
  /** Additional class name for the popover container */
  className?: string;
  /** Popover width in pixels or CSS length */
  width?: number | string;
  /** Distance in pixels between anchor and popover @default 8 */
  offset?: number;
  /** Match the anchor element's width @default false */
  matchAnchorWidth?: boolean;
  /** Title for the modal/sheet on mobile */
  mobileDrawerTitle?: string;
  /** Accessible label for the mobile close button */
  closeLabel: string;
  /** Horizontal alignment @default "start" */
  align?: "start" | "center" | "end";
  /** No styling just functionality @default false */
  unstyled?: boolean;
  /** Explicit container element for the desktop portal */
  portalContainer?: Element | null;
}

const VIEWPORT_PADDING = 16;

function getAnchorRect(
  anchorRef?: React.RefObject<HTMLElement | null>,
  anchorPoint?: { x: number; y: number } | null
) {
  if (anchorRef?.current) return anchorRef.current.getBoundingClientRect();
  if (anchorPoint) {
    return {
      top: anchorPoint.y,
      bottom: anchorPoint.y,
      left: anchorPoint.x,
      right: anchorPoint.x,
      width: 0,
      height: 0,
    };
  }
  return null;
}

export function Popover({
  isOpen,
  onClose,
  anchorRef,
  anchorPoint,
  children,
  className,
  width = 280,
  offset = 8,
  matchAnchorWidth = false,
  mobileDrawerTitle,
  closeLabel,
  align = "start",
  unstyled = false,
  portalContainer,
}: PopoverProps) {
  const isHydrated = useIsHydrated();
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 48rem)");
  const isDesktopOpen = isHydrated && isOpen && !isMobile;

  useLayoutEffect(() => {
    if (!isDesktopOpen) return;

    const updatePosition = () => {
      const el = containerRef.current;
      const rect = getAnchorRect(anchorRef, anchorPoint);
      if (!el || !rect) return;

      const targetWidth = matchAnchorWidth && anchorRef?.current ? rect.width : width;
      el.style.width = typeof targetWidth === "number" ? `${targetWidth}px` : targetWidth;

      const actualWidth = el.offsetWidth;
      const height = el.offsetHeight;

      const desiredLeft =
        align === "end"
          ? rect.right - actualWidth
          : align === "center"
            ? rect.left + (rect.width - actualWidth) / 2
            : rect.left;

      const left = Math.max(
        VIEWPORT_PADDING,
        Math.min(desiredLeft, window.innerWidth - actualWidth - VIEWPORT_PADDING)
      );

      const spaceBelow = window.innerHeight - rect.bottom - offset - VIEWPORT_PADDING;
      const spaceAbove = rect.top - offset - VIEWPORT_PADDING;
      const shouldFlip = spaceBelow < height && spaceAbove > spaceBelow;

      const top = shouldFlip
        ? Math.max(VIEWPORT_PADDING, rect.top - height - offset)
        : Math.min(rect.bottom + offset, window.innerHeight - height - VIEWPORT_PADDING);

      el.style.top = `${top}px`;
      el.style.left = `${left}px`;
      el.style.maxHeight = `${Math.max(80, shouldFlip ? spaceAbove : spaceBelow)}px`;
    };

    const controller = new AbortController();
    updatePosition();
    window.addEventListener("resize", updatePosition, { signal: controller.signal });
    window.addEventListener("scroll", updatePosition, { capture: true, signal: controller.signal });

    return () => controller.abort();
  }, [isDesktopOpen, anchorRef, anchorPoint, width, offset, matchAnchorWidth, align]);

  useEffect(() => {
    if (!isDesktopOpen) return;

    const controller = new AbortController();

    document.addEventListener(
      "mousedown",
      (event) => {
        const target = event.target as Node;
        if (containerRef.current?.contains(target) || anchorRef?.current?.contains(target)) return;
        onClose();
      },
      { signal: controller.signal }
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        onClose();
      },
      { signal: controller.signal }
    );

    return () => controller.abort();
  }, [isDesktopOpen, anchorRef, onClose]);

  if (!isHydrated) return null;

  if (isMobile) {
    return (
      <Modal
        open={isOpen}
        onClose={onClose}
        title={mobileDrawerTitle}
        closeLabel={closeLabel}
        size="auto">
        {children}
      </Modal>
    );
  }

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={containerRef}
      className={cn(styles.popover, !unstyled && styles.surface, className)}
      onClick={(event) => event.stopPropagation()}>
      {children}
    </div>,
    portalContainer || anchorRef?.current?.closest("dialog") || document.body
  );
}
