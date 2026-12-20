"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import styles from "./PillSelector.module.css";
import { cn } from "../../utils/cn";
import { useControllableState } from "../../utils/useControllableState";
import { useMergedRef } from "../../utils/useMergedRef";
import { DropdownMenu } from "../DropdownMenu/DropdownMenu";

export interface PillSelectorOption {
  /** Option identifier */
  id: string;
  /** Label text (optional) */
  label: React.ReactNode;
  /** Icon element (optional) */
  icon?: React.ReactNode;
  /** Disable selection for this option @default false */
  disabled?: boolean;
}

export interface PillSelectorProps extends Omit<React.ComponentPropsWithRef<"div">, "onChange"> {
  /** Pill options */
  options: PillSelectorOption[];
  /** Selected option */
  value?: string;
  /** Initial uncontrolled selected option */
  defaultValue?: string;
  /** onChange handler for selected option changes */
  onChange?: (_id: string) => void;
  /** Pill button size @default "md" */
  size?: "sm" | "md";
  /** Fill container width @default false */
  fullWidth?: boolean;
  /** Accessible label for the overflow menu @default "More options" */
  moreAriaLabel?: string;
  /** Accessible label for the mobile overflow drawer close button @default "Close" */
  closeLabel?: string;
}

interface PillBox {
  x: number;
  width: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  active: boolean;
  targetId: string | null;
}

const MORE_ID = "__pill_more__";
const GAP = 4;
const PADDING = 8;
const MORE_BTN_WIDTH = 44;
const DRAG_THRESHOLD = 4;

function setsEqual(a: Set<string> | null, b: Set<string> | null): boolean {
  if (a === b) return true;
  if (!a || !b || a.size !== b.size) return false;
  for (const id of a) {
    if (!b.has(id)) return false;
  }
  return true;
}

function computeVisibleIds(
  options: PillSelectorOption[],
  widths: Record<string, number>,
  hostWidth: number,
  selectedId?: string
): Set<string> | null {
  if (!hostWidth || options.length === 0) return null;
  const itemWidths = options.map((opt) => widths[opt.id] ?? 0);
  if (itemWidths.some((w) => w === 0)) return null;

  const available = Math.max(0, hostWidth - PADDING);
  const total = itemWidths.reduce((sum, w) => sum + w, 0) + Math.max(0, options.length - 1) * GAP;
  if (total <= available) return null;

  const budget = Math.max(0, available - MORE_BTN_WIDTH - GAP);
  const visible = new Set<string>();
  let used = 0;

  const selectedIdx = options.findIndex((o) => o.id === selectedId);
  if (selectedIdx >= 0) {
    visible.add(options[selectedIdx].id);
    used = itemWidths[selectedIdx];
  }

  for (let i = 0; i < options.length; i++) {
    const id = options[i].id;
    if (visible.has(id)) continue;
    const needed = (visible.size > 0 ? GAP : 0) + itemWidths[i];
    if (used + needed <= budget || visible.size === 0) {
      visible.add(id);
      used += needed;
    }
  }

  return visible;
}

export function PillSelector({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  fullWidth = false,
  moreAriaLabel = "More options",
  closeLabel = "Close",
  className,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ref,
  ...props
}: PillSelectorProps) {
  const [selectedId, setSelectedId] = useControllableState({
    prop: value,
    defaultProp: defaultValue ?? options.find((opt) => !opt.disabled)?.id ?? "",
    onChange,
  });

  const trackRef = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(trackRef, ref);
  const buttonsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const widthsRef = useRef<Record<string, number>>({});
  const suppressClickRef = useRef(false);
  const dragRef = useRef<DragState | null>(null);

  const [pill, setPill] = useState<PillBox | null>(null);
  const [dragTarget, setDragTarget] = useState<string | null>(null);
  const [visibleIds, setVisibleIds] = useState<Set<string> | null>(null);

  const visibleOptions = visibleIds ? options.filter((opt) => visibleIds.has(opt.id)) : options;
  const overflowOptions = visibleIds ? options.filter((opt) => !visibleIds.has(opt.id)) : [];

  const boxOf = useCallback((id: string | null | undefined): PillBox | null => {
    const track = trackRef.current;
    const el = id ? buttonsRef.current[id] : null;
    if (!track || !el) return null;
    const tr = track.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    return { x: er.left - tr.left, width: er.width };
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const host = track?.parentElement ?? track;
    if (!host) return;

    const syncOverflow = () => {
      if (dragRef.current?.active) return;

      for (const opt of options) {
        const el = buttonsRef.current[opt.id];
        if (el) widthsRef.current[opt.id] = el.offsetWidth;
      }

      const next = computeVisibleIds(options, widthsRef.current, host.clientWidth, selectedId);
      setVisibleIds((prev) => (setsEqual(prev, next) ? prev : next));
    };

    syncOverflow();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncOverflow);
    observer.observe(host);
    return () => observer.disconnect();
  }, [options, selectedId, size, fullWidth]);

  useLayoutEffect(() => {
    setPill(boxOf(dragTarget ?? selectedId));
  }, [boxOf, dragTarget, fullWidth, selectedId, size, visibleIds]);

  const targetIds = [
    ...visibleOptions.filter((o) => !o.disabled).map((o) => o.id),
    ...(overflowOptions.length > 0 ? [MORE_ID] : []),
  ];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e);
    suppressClickRef.current = false;
    if (e.button !== 0 || targetIds.length < 2) return;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      active: false,
      targetId: null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || e.pointerId !== drag.pointerId) return;

    if (!drag.active) {
      if (Math.abs(e.clientX - drag.startX) < DRAG_THRESHOLD) return;
      drag.active = true;
      suppressClickRef.current = true;
      track.setPointerCapture(e.pointerId);
    }

    const pointerX = e.clientX - track.getBoundingClientRect().left;
    let bestId: string | null = null;
    let bestDist = Infinity;

    for (const id of targetIds) {
      const box = boxOf(id);
      if (!box) continue;
      const dist = Math.abs(pointerX - (box.x + box.width / 2));
      if (dist < bestDist) {
        bestDist = dist;
        bestId = id;
      }
    }

    if (bestId && bestId !== drag.targetId) {
      drag.targetId = bestId;
      setDragTarget(bestId);
    }
  };

  const endDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    handler?: React.PointerEventHandler<HTMLDivElement>
  ) => {
    handler?.(e);
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    if (!drag.active) return;

    if (trackRef.current?.hasPointerCapture(e.pointerId))
      trackRef.current.releasePointerCapture(e.pointerId);

    const nextId = drag.targetId;
    setDragTarget(null);

    if (nextId === MORE_ID) {
      requestAnimationFrame(() => buttonsRef.current[MORE_ID]?.click());
    } else if (nextId && nextId !== selectedId) {
      setSelectedId(nextId);
    }
  };

  const isDragging = dragTarget !== null;
  const highlightedId = dragTarget ?? selectedId;

  return (
    <div
      ref={mergedRef}
      role="radiogroup"
      className={cn(
        styles.pillSelector,
        styles[`size-${size}`],
        fullWidth && styles.fullWidth,
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => endDrag(e, onPointerUp)}
      onPointerCancel={(e) => endDrag(e, onPointerCancel)}
      {...props}>
      <span
        aria-hidden="true"
        className={styles.indicator}
        data-dragging={isDragging || undefined}
        data-visible={pill !== null || undefined}
        style={
          pill
            ? {
                transform: `translate3d(${pill.x}px, 0, 0)`,
                inlineSize: `${pill.width}px`,
              }
            : undefined
        }
      />
      {visibleOptions.map((opt) => (
        <button
          key={opt.id}
          ref={(el) => {
            buttonsRef.current[opt.id] = el;
            if (el) widthsRef.current[opt.id] = el.offsetWidth;
          }}
          type="button"
          role="radio"
          aria-checked={selectedId === opt.id}
          disabled={opt.disabled}
          className={cn(
            styles.option,
            highlightedId === opt.id && styles.active,
            fullWidth && styles.optionFill
          )}
          onClick={() => {
            if (!opt.disabled && !suppressClickRef.current) setSelectedId(opt.id);
          }}>
          {opt.icon && <span className={styles.icon}>{opt.icon}</span>}
          <span>{opt.label}</span>
        </button>
      ))}
      {overflowOptions.length > 0 && (
        <DropdownMenu align="end">
          <DropdownMenu.Trigger>
            <button
              ref={(el) => {
                buttonsRef.current[MORE_ID] = el;
              }}
              type="button"
              aria-label={moreAriaLabel}
              className={cn(
                styles.option,
                styles.moreButton,
                highlightedId === MORE_ID && styles.active
              )}>
              ···
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content closeLabel={closeLabel}>
            {overflowOptions.map((opt) => (
              <DropdownMenu.Item
                key={opt.id}
                icon={opt.icon}
                disabled={opt.disabled}
                onClick={() => {
                  if (!opt.disabled) setSelectedId(opt.id);
                }}>
                {opt.label}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu>
      )}
    </div>
  );
}
