"use client";

import React, { createContext, use, useCallback, useEffect, useRef, useState } from "react";
import { MdDragIndicator } from "react-icons/md";
import styles from "./FloatingCard.module.css";
import { cn } from "../../utils/cn";
import { useControllableState } from "../../utils/useControllableState";

export interface FloatingCardPosition {
  x: number;
  y: number;
}

export interface FloatingCardProps extends React.ComponentPropsWithRef<"div"> {
  /** Controlled drag offset */
  position?: FloatingCardPosition;
  /** Uncontrolled initial drag offset */
  defaultPosition?: FloatingCardPosition;
  /** onChange handler called when the card is dragged */
  onPositionChange?: (_position: FloatingCardPosition) => void;
  /** Enable pointer/touch dragging @default true */
  draggable?: boolean;
  /** Container shape @default "card" */
  shape?: "card" | "pill";
}

const FloatingCardContext = createContext<{ draggable: boolean }>({ draggable: true });

const DEFAULT_POSITION: FloatingCardPosition = { x: 0, y: 0 };

const INTERACTIVE_SELECTOR =
  "button, a, input, select, textarea, label, [role='button'], [data-no-drag], [data-floating-card-body]";

export function FloatingCardRoot({
  children,
  position: positionProp,
  defaultPosition = DEFAULT_POSITION,
  onPositionChange,
  draggable = true,
  shape = "card",
  className,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ref,
  ...props
}: FloatingCardProps) {
  const [position = DEFAULT_POSITION, setPosition] = useControllableState<FloatingCardPosition>({
    prop: positionProp,
    defaultProp: defaultPosition,
    onChange: onPositionChange,
  });

  const [dragging, setDragging] = useState(false);
  const posRef = useRef(position);
  useEffect(() => {
    posRef.current = position;
  }, [position]);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (!draggable || e.defaultPrevented) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      if (!target || !e.currentTarget.contains(target)) return;
      if (target.closest(INTERACTIVE_SELECTOR)) return;

      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originX: posRef.current.x,
        originY: posRef.current.y,
      };
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    },
    [draggable, onPointerDown]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      setPosition({
        x: drag.originX + (e.clientX - drag.startX),
        y: drag.originY + (e.clientY - drag.startY),
      });
    },
    [onPointerMove, setPosition]
  );

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if already released
    }
  }, []);

  return (
    <FloatingCardContext value={{ draggable }}>
      <div
        ref={ref}
        data-dragging={dragging ? "true" : undefined}
        className={cn(styles.floatingCard, styles[shape], draggable && styles.draggable, className)}
        style={{
          transform:
            position.x !== 0 || position.y !== 0
              ? `translate3d(${position.x}px, ${position.y}px, 0)`
              : undefined,
          ...style,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => {
          onPointerUp?.(e);
          endDrag(e);
        }}
        onPointerCancel={(e) => {
          onPointerCancel?.(e);
          endDrag(e);
        }}
        onLostPointerCapture={(e) => {
          onLostPointerCapture?.(e);
          endDrag(e);
        }}
        {...props}>
        {children}
      </div>
    </FloatingCardContext>
  );
}

export interface FloatingCardHeaderProps extends Omit<
  React.ComponentPropsWithRef<"header">,
  "title"
> {
  /** Optional header title */
  title?: React.ReactNode;
  /** Optional leading icon */
  icon?: React.ReactNode;
  /** Optional trailing actions */
  action?: React.ReactNode;
}

export function FloatingCardHeader({
  title,
  icon,
  action,
  children,
  className,
  ref,
  ...props
}: FloatingCardHeaderProps) {
  return (
    <header ref={ref} className={cn(styles.header, className)} {...props}>
      {title || icon ? (
        <div className={styles.headerTitle}>
          {icon}
          {title && <span>{title}</span>}
        </div>
      ) : null}
      {children}
      {action ? <div className={styles.headerAction}>{action}</div> : null}
    </header>
  );
}

export type FloatingCardBodyProps = React.ComponentPropsWithRef<"div">;

export function FloatingCardBody({ children, className, ref, ...props }: FloatingCardBodyProps) {
  return (
    <div ref={ref} data-floating-card-body="" className={cn(styles.body, className)} {...props}>
      {children}
    </div>
  );
}

export type FloatingCardHandleProps = React.ComponentPropsWithRef<"span">;

export function FloatingCardHandle({
  children,
  className,
  ref,
  ...props
}: FloatingCardHandleProps) {
  const { draggable } = use(FloatingCardContext);
  if (!draggable) return null;
  return (
    <span ref={ref} aria-hidden="true" className={cn(styles.handle, className)} {...props}>
      {children ?? <MdDragIndicator size={16} style={{ transform: "rotate(90deg)" }} />}
    </span>
  );
}

export type FloatingCardDividerProps = React.ComponentPropsWithRef<"hr">;

export function FloatingCardDivider({ className, ref, ...props }: FloatingCardDividerProps) {
  return <hr ref={ref} className={cn(styles.divider, className)} {...props} />;
}

export const FloatingCard = Object.assign(FloatingCardRoot, {
  Header: FloatingCardHeader,
  Body: FloatingCardBody,
  Handle: FloatingCardHandle,
  Divider: FloatingCardDivider,
});
