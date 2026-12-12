import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export const ITEM_ANGLE = 24;
const WHEEL_PX_PER_ITEM = 100;
const WHEEL_SETTLE_MS = 120;

export const mod = (n: number, m: number) => ((n % m) + m) % m;
const slotOf = (rotation: number) => Math.round(rotation / ITEM_ANGLE);

interface DrumConfig {
  count: number;
  loop: boolean;
  onSnap: (_index: number) => void;
}

export function useDrum(initialIndex: number, config: DrumConfig) {
  const [rotation, setRotation] = useState(initialIndex * ITEM_ANGLE);
  const elRef = useRef<HTMLDivElement>(null);
  const cfgRef = useRef(config);
  const stateRef = useRef({
    rot: initialIndex * ITEM_ANGLE,
    raf: 0,
    timer: 0,
    dragging: false,
    moved: false,
    startY: 0,
    startRot: 0,
    lastY: 0,
    lastT: 0,
    velocity: 0,
  });

  useEffect(() => {
    cfgRef.current = config;
  });

  const rowHeight = () => (elRef.current?.clientHeight ?? 190) / 5;

  const stop = useCallback(() => {
    cancelAnimationFrame(stateRef.current.raf);
    clearTimeout(stateRef.current.timer);
  }, []);

  const turn = useCallback((r: number) => {
    stateRef.current.rot = r;
    setRotation(r);
  }, []);

  const clamp = useCallback((r: number) => {
    const { count, loop } = cfgRef.current;
    return loop ? r : Math.max(0, Math.min((count - 1) * ITEM_ANGLE, r));
  }, []);

  const animateTo = useCallback(
    (target: number, ms: number) => {
      stop();
      const from = stateRef.current.rot;
      const t0 = performance.now();
      const frame = (now: number) => {
        const p = Math.min(1, (now - t0) / ms);
        turn(p < 1 ? from + (target - from) * (1 - (1 - p) ** 3) : target);
        if (p < 1) stateRef.current.raf = requestAnimationFrame(frame);
      };
      stateRef.current.raf = requestAnimationFrame(frame);
    },
    [stop, turn]
  );

  const snapTo = useCallback(
    (target: number, ms: number) => {
      const { count, onSnap } = cfgRef.current;
      onSnap(mod(slotOf(target), count));
      animateTo(target, ms);
    },
    [animateTo]
  );

  const rotationFor = useCallback((index: number) => {
    const { count, loop } = cfgRef.current;
    const slot = slotOf(stateRef.current.rot);
    let diff = index - mod(slot, count);
    if (loop) diff = mod(diff + count / 2, count) - count / 2;
    return (slot + diff) * ITEM_ANGLE;
  }, []);

  useEffect(() => {
    const element = elRef.current;
    if (!element) return;

    const controller = new AbortController();
    const state = stateRef.current;

    element.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        event.preventDefault();
        cancelAnimationFrame(state.raf);
        clearTimeout(state.timer);
        const px = event.deltaY * (event.deltaMode === 1 ? rowHeight() : 1);
        turn(clamp(state.rot + (px / WHEEL_PX_PER_ITEM) * ITEM_ANGLE));
        state.timer = window.setTimeout(
          () => snapTo(clamp(slotOf(state.rot) * ITEM_ANGLE), 160),
          WHEEL_SETTLE_MS
        );
      },
      { passive: false, signal: controller.signal }
    );

    return () => {
      controller.abort();
      cancelAnimationFrame(state.raf);
      clearTimeout(state.timer);
    };
  }, [clamp, snapTo, turn]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(stateRef.current, {
      dragging: true,
      moved: false,
      startY: e.clientY,
      startRot: stateRef.current.rot,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
    });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const current = stateRef.current;
    if (!current.dragging) return;
    if (Math.abs(e.clientY - current.startY) > 3) current.moved = true;
    turn(clamp(current.startRot - ((e.clientY - current.startY) / rowHeight()) * ITEM_ANGLE));
    const now = performance.now();
    if (now - current.lastT > 8) {
      current.velocity = -((e.clientY - current.lastY) / (now - current.lastT));
      current.lastY = e.clientY;
      current.lastT = now;
    }
  };

  const onPointerUp = () => {
    const current = stateRef.current;
    if (!current.dragging) return;
    current.dragging = false;
    const v =
      performance.now() - current.lastT > 60 ? 0 : Math.max(-1.5, Math.min(1.5, current.velocity));
    snapTo(
      clamp(slotOf(current.rot + v * 90) * ITEM_ANGLE),
      Math.min(380, Math.max(180, Math.abs(v) * 160))
    );
  };

  const goTo = useCallback(
    (index: number, ms = 200) => snapTo(rotationFor(index), ms),
    [rotationFor, snapTo]
  );

  const follow = useCallback(
    (index: number) => animateTo(rotationFor(index), 200),
    [animateTo, rotationFor]
  );

  const wasDragged = useCallback(() => stateRef.current.moved, []);

  return {
    rotation,
    elRef,
    goTo,
    follow,
    wasDragged,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
  };
}
