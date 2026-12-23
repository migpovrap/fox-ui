"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FiBookOpen as BookOpen,
  FiCode as Code2,
  FiInfo as Info,
  FiMonitor as Monitor,
  FiRotateCcw as RotateCcw,
  FiSliders as SlidersHorizontal,
  FiSmartphone as Smartphone,
  FiTablet as Tablet,
  FiX as CloseIcon,
} from "react-icons/fi";
import { CodeBlock } from "@/components/CodeBlock";
import {
  Badge,
  Button,
  Card,
  ColourPicker,
  ColourSwatch,
  FloatingCard,
  type FloatingCardPosition,
  Input,
  PillSelector,
  Popover,
  Select,
  Stack,
  Text,
  ToggleSwitch,
} from "@migpovrap/fox-ui";
import { getPlaygroundEntry } from "@/components/demos";
import { getDefaultProps, type ControlDef } from "@/components/demos/types";
import styles from "@/styles/components/CanvasPlayground.module.css";

type ViewportCategory = "mobile" | "tablet" | "desktop";
type FloatingPanel = "info" | "controls" | "code" | "api" | null;

interface DevicePreset {
  id: string;
  label: string;
  width: number;
  height: number;
}

const MOBILE_DEVICES: DevicePreset[] = [
  { id: "iphone-15-pro", label: "iPhone 15 Pro", width: 393, height: 852 },
  { id: "samsung-s25-edge", label: "Samsung S25 Edge", width: 412, height: 915 },
  { id: "iphone-se", label: "iPhone SE", width: 375, height: 667 },
];

const TABLET_DEVICES: DevicePreset[] = [
  { id: "ipad-air-11", label: 'iPad Air 11"', width: 820, height: 1180 },
  { id: "ipad-mini", label: "iPad Mini", width: 768, height: 1024 },
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const ZERO_POS: FloatingCardPosition = { x: 0, y: 0 };

const joinClasses = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

function ColourControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <Stack direction="row" align="center" justify="between" gap="sm">
      <span className={styles.controlLabel}>{label}</span>
      <ColourSwatch
        ref={triggerRef}
        colour={value}
        size="md"
        ariaLabel={`Pick ${label}`}
        onClick={() => setOpen((prev) => !prev)}
      />
      <Popover
        isOpen={open}
        onClose={() => setOpen(false)}
        anchorRef={triggerRef}
        align="end"
        width="auto"
        mobileDrawerTitle={label}
        closeLabel="Close"
        unstyled>
        <ColourPicker
          value={value}
          onChange={onChange}
          labels={{ hue: "Hue", hex: "Hex colour" }}
        />
      </Popover>
    </Stack>
  );
}

export interface CanvasPlaygroundProps {
  name: string;
  title: string;
  description?: string;
  category?: string;
  apiContent?: React.ReactNode;
}

export function CanvasPlayground({
  name,
  title,
  description,
  category,
  apiContent,
}: CanvasPlaygroundProps) {
  const entry = getPlaygroundEntry(name);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const defaultProps = useMemo(() => (entry ? getDefaultProps(entry.controls) : {}), [entry]);

  const [props, setProps] = useState<Record<string, unknown>>(defaultProps);
  const [viewportCategory, setViewportCategory] = useState<ViewportCategory>("desktop");
  const [mobileDeviceId, setMobileDeviceId] = useState<string>(MOBILE_DEVICES[0].id);
  const [tabletDeviceId, setTabletDeviceId] = useState<string>(TABLET_DEVICES[0].id);
  const [activePanel, setActivePanel] = useState<FloatingPanel>(null);
  const [iframeReady, setIframeReady] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  const [topPos, setTopPos] = useState<FloatingCardPosition>(ZERO_POS);
  const [bottomPos, setBottomPos] = useState<FloatingCardPosition>(ZERO_POS);

  useEffect(() => {
    if (!activePanel) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePanel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel]);

  const postToIframe = useCallback((message: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "FOX_PLAYGROUND_READY" && event.data?.component === name) {
        setIframeReady(true);
      } else if (event.data?.type === "FOX_PLAYGROUND_OVERLAY" && event.data?.component === name) {
        setOverlayOpen(Boolean(event.data.open));
      } else if (event.data?.type === "FOX_PLAYGROUND_INTERACT" && event.data?.component === name) {
        setActivePanel(null);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [name]);

  useEffect(() => {
    if (!iframeReady) return;
    postToIframe({ type: "FOX_PLAYGROUND_PROPS", component: name, props });
  }, [iframeReady, name, props, postToIframe]);

  if (!entry) {
    return (
      <div className={joinClasses(styles.root, styles.notFound)}>
        <Card variant="flat">
          <Card.Body>
            <Text size="sm" variant="muted">
              Playground entry &ldquo;{name}&rdquo; not found.
            </Text>
          </Card.Body>
        </Card>
      </div>
    );
  }

  const activeDevice =
    viewportCategory === "mobile"
      ? (MOBILE_DEVICES.find((device) => device.id === mobileDeviceId) ?? MOBILE_DEVICES[0])
      : viewportCategory === "tablet"
        ? (TABLET_DEVICES.find((device) => device.id === tabletDeviceId) ?? TABLET_DEVICES[0])
        : null;

  const deviceList =
    viewportCategory === "mobile"
      ? MOBILE_DEVICES
      : viewportCategory === "tablet"
        ? TABLET_DEVICES
        : [];

  const generatedCode = entry.formatCode(props);
  const hasControls = entry.controls.length > 0;

  const togglePanel = (panel: Exclude<FloatingPanel, null>) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  const handleReset = () => {
    setProps(defaultProps);
  };

  const handleResetAll = () => {
    setProps(defaultProps);
    setViewportCategory("desktop");
    setMobileDeviceId(MOBILE_DEVICES[0].id);
    setTabletDeviceId(TABLET_DEVICES[0].id);
    setActivePanel(null);
    setTopPos(ZERO_POS);
    setBottomPos(ZERO_POS);
  };

  const updateProp = (key: string, value: unknown) => {
    setProps((prev) => ({ ...prev, [key]: value }));
  };

  const renderControl = (ctrl: ControlDef) => {
    const val = props[ctrl.name];

    if (ctrl.type === "boolean") {
      return (
        <Stack key={ctrl.name} direction="row" align="center" justify="between" gap="sm">
          <span className={styles.controlLabel}>{ctrl.label}</span>
          <ToggleSwitch
            size="sm"
            checked={Boolean(val)}
            onChange={(next) => updateProp(ctrl.name, next)}
          />
        </Stack>
      );
    }

    if (ctrl.type === "select") {
      const normalized = ctrl.options.map((opt) =>
        typeof opt === "string" ? { value: opt, label: opt } : opt
      );
      const totalChars = normalized.reduce((acc, opt) => acc + opt.label.length, 0);
      const fitsPillSelector = normalized.length <= 4 && totalChars <= 24;

      return (
        <Stack key={ctrl.name} gap="sm">
          <span className={styles.controlLabel}>{ctrl.label}</span>
          {fitsPillSelector ? (
            <PillSelector
              size="sm"
              value={String(val)}
              onChange={(next) => updateProp(ctrl.name, next)}
              options={normalized.map((opt) => ({
                id: opt.value,
                label: opt.label,
              }))}
            />
          ) : (
            <Select
              value={String(val)}
              onChange={(next) => updateProp(ctrl.name, next)}
              closeLabel="Close"
              options={normalized}
            />
          )}
        </Stack>
      );
    }

    if (ctrl.type === "number") {
      return (
        <Input
          key={ctrl.name}
          type="number"
          label={ctrl.label}
          value={String(val ?? ctrl.defaultValue)}
          min={ctrl.min}
          max={ctrl.max}
          step={ctrl.step ?? 1}
          onChange={(event) => updateProp(ctrl.name, Number(event.target.value))}
        />
      );
    }

    if (ctrl.type === "color") {
      return (
        <ColourControl
          key={ctrl.name}
          label={ctrl.label}
          value={String(val ?? ctrl.defaultValue)}
          onChange={(hex) => updateProp(ctrl.name, hex)}
        />
      );
    }

    return (
      <Input
        key={ctrl.name}
        label={ctrl.label}
        value={String(val ?? "")}
        maxLength={ctrl.maxLength}
        onChange={(event) => updateProp(ctrl.name, event.target.value)}
      />
    );
  };

  const viewportOptions = [
    { id: "mobile", label: "Mobile", icon: Smartphone },
    { id: "tablet", label: "Tablet", icon: Tablet },
    { id: "desktop", label: "Desktop", icon: Monitor },
  ] as const;

  return (
    <div
      className={styles.root}
      onPointerDown={() => {
        if (activePanel) setActivePanel(null);
      }}>
      <div className={joinClasses(styles.resetCorner, overlayOpen && styles.hidden)}>
        <Button
          size="xs"
          icon
          variant="ghost"
          color="neutral"
          shape="pill"
          onClick={handleResetAll}
          title="Reset canvas & layout"
          aria-label="Reset canvas & layout">
          <RotateCcw size={14} />
        </Button>
      </div>

      <div className={joinClasses(styles.stage, activeDevice && styles.stageDevice)}>
        <div className={activeDevice ? styles.frameDevice : styles.frameFill}>
          {activeDevice ? (
            <div className={styles.deviceBar}>
              <select
                aria-label="Device model"
                value={activeDevice.id}
                onChange={(event) => {
                  if (viewportCategory === "mobile") {
                    setMobileDeviceId(event.target.value);
                  } else if (viewportCategory === "tablet") {
                    setTabletDeviceId(event.target.value);
                  }
                }}
                className={styles.deviceSelect}>
                {deviceList.map((dev) => (
                  <option key={dev.id} value={dev.id}>
                    {dev.label}
                  </option>
                ))}
              </select>
              <span className={styles.deviceSep} />
              <span className={styles.deviceDims}>
                {activeDevice.width} × {activeDevice.height}
              </span>
            </div>
          ) : null}

          <div
            style={
              activeDevice ? { width: activeDevice.width, height: activeDevice.height } : undefined
            }
            className={activeDevice ? styles.deviceShell : styles.frameFill}>
            <iframe
              ref={iframeRef}
              src={`${basePath}/preview/${name}/`}
              title={`${title} Interactive Preview`}
              className={styles.iframe}
            />
          </div>
        </div>
      </div>

      <FloatingCard
        position={topPos}
        onPositionChange={setTopPos}
        className={joinClasses(styles.topFloatingCard, overlayOpen && styles.hidden)}>
        <Stack direction="row" align="start" justify="between" gap="sm">
          <div className={styles.topCardMeta}>
            <Stack direction="row" align="center" gap="sm">
              <h1 className={styles.title}>{title}</h1>
              {category ? (
                <Badge variant="primary" size="sm">
                  {category}
                </Badge>
              ) : null}
            </Stack>
            {description ? <p className={styles.description}>{description}</p> : null}
          </div>
          <FloatingCard.Handle />
        </Stack>

        <div className={styles.viewportRow}>
          {viewportOptions.map(({ id, label, icon: Icon }) => {
            const active = viewportCategory === id;
            return (
              <Button
                key={id}
                size="xs"
                variant={active ? "solid" : "ghost"}
                color={active ? "primary" : "neutral"}
                onClick={() => setViewportCategory(id)}>
                <Icon size={13} />
                <span>{label}</span>
              </Button>
            );
          })}
        </div>
      </FloatingCard>

      <div
        onPointerDown={(event) => event.stopPropagation()}
        className={joinClasses(styles.bottomDock, overlayOpen && styles.hidden)}>
        {activePanel === "info" ? (
          <FloatingCard
            position={bottomPos}
            onPositionChange={setBottomPos}
            className={joinClasses(styles.panel, styles.panelSm, styles.mobileOnly)}>
            <FloatingCard.Header
              title={title}
              icon={<Info size={14} className={styles.accentIcon} />}
              action={
                <Button
                  size="xs"
                  icon
                  variant="ghost"
                  color="neutral"
                  shape="pill"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close info">
                  <CloseIcon size={14} />
                </Button>
              }
            />
            <FloatingCard.Body className={joinClasses(styles.panelBody, styles.panelBodyPadded)}>
              {category ? (
                <Badge variant="primary" size="sm">
                  {category}
                </Badge>
              ) : null}
              {description ? <p className={styles.description}>{description}</p> : null}
              <div className={styles.viewportRow}>
                {viewportOptions.map(({ id, label, icon: Icon }) => {
                  const active = viewportCategory === id;
                  return (
                    <Button
                      key={id}
                      size="xs"
                      fullWidth
                      variant={active ? "solid" : "ghost"}
                      color={active ? "primary" : "neutral"}
                      onClick={() => setViewportCategory(id)}>
                      <Icon size={13} />
                      <span>{label}</span>
                    </Button>
                  );
                })}
              </div>
            </FloatingCard.Body>
          </FloatingCard>
        ) : null}

        {activePanel === "controls" && hasControls ? (
          <FloatingCard
            position={bottomPos}
            onPositionChange={setBottomPos}
            className={joinClasses(styles.panel, styles.panelSm)}>
            <FloatingCard.Header
              title="Controls"
              icon={<SlidersHorizontal size={14} className={styles.accentIcon} />}
              action={
                <>
                  <Button
                    size="xs"
                    variant="ghost"
                    color="neutral"
                    onClick={handleReset}
                    title="Reset props">
                    <RotateCcw size={12} />
                    <span>Reset</span>
                  </Button>
                  <Button
                    size="xs"
                    icon
                    variant="ghost"
                    color="neutral"
                    shape="pill"
                    onClick={() => setActivePanel(null)}
                    aria-label="Close controls">
                    <CloseIcon size={14} />
                  </Button>
                </>
              }
            />
            <FloatingCard.Body className={joinClasses(styles.panelBody, styles.panelBodyPadded)}>
              {entry.controls.map(renderControl)}
            </FloatingCard.Body>
          </FloatingCard>
        ) : null}

        {activePanel === "code" ? (
          <FloatingCard
            position={bottomPos}
            onPositionChange={setBottomPos}
            className={joinClasses(styles.panel, styles.panelMd)}>
            <FloatingCard.Header
              title="Usage Code"
              icon={<Code2 size={14} className={styles.accentIcon} />}
              action={
                <Button
                  size="xs"
                  icon
                  variant="ghost"
                  color="neutral"
                  shape="pill"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close code">
                  <CloseIcon size={14} />
                </Button>
              }
            />
            <FloatingCard.Body className={styles.panelBody}>
              <CodeBlock lang="tsx" code={generatedCode} seamless />
            </FloatingCard.Body>
          </FloatingCard>
        ) : null}

        {activePanel === "api" ? (
          <FloatingCard
            position={bottomPos}
            onPositionChange={setBottomPos}
            className={joinClasses(styles.panel, styles.panelLg)}>
            <FloatingCard.Header
              title="API Reference"
              icon={<BookOpen size={14} className={styles.accentIcon} />}
              action={
                <Button
                  size="xs"
                  icon
                  variant="ghost"
                  color="neutral"
                  shape="pill"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close API reference">
                  <CloseIcon size={14} />
                </Button>
              }
            />
            <FloatingCard.Body className={joinClasses(styles.panelBody, styles.panelBodyPadded)}>
              {apiContent}
            </FloatingCard.Body>
          </FloatingCard>
        ) : null}

        <FloatingCard
          shape="pill"
          position={bottomPos}
          onPositionChange={setBottomPos}
          className={styles.pillBar}>
          <FloatingCard.Handle className={styles.pillHandle} />
          <Button
            size="xs"
            shape="pill"
            variant={activePanel === "info" ? "solid" : "ghost"}
            color={activePanel === "info" ? "primary" : "neutral"}
            onClick={() => togglePanel("info")}
            className={styles.mobileOnly}>
            <Info size={13} />
            <span>Info</span>
          </Button>

          {hasControls ? (
            <Button
              size="xs"
              shape="pill"
              variant={activePanel === "controls" ? "solid" : "ghost"}
              color={activePanel === "controls" ? "primary" : "neutral"}
              onClick={() => togglePanel("controls")}>
              <SlidersHorizontal size={13} />
              <span>Controls</span>
            </Button>
          ) : null}

          <Button
            size="xs"
            shape="pill"
            variant={activePanel === "code" ? "solid" : "ghost"}
            color={activePanel === "code" ? "primary" : "neutral"}
            onClick={() => togglePanel("code")}>
            <Code2 size={13} />
            <span>Code</span>
          </Button>

          <Button
            size="xs"
            shape="pill"
            variant={activePanel === "api" ? "solid" : "ghost"}
            color={activePanel === "api" ? "primary" : "neutral"}
            onClick={() => togglePanel("api")}>
            <BookOpen size={13} />
            <span>API</span>
          </Button>

          {hasControls ? (
            <Button
              size="xs"
              icon
              variant="ghost"
              color="neutral"
              shape="pill"
              onClick={handleReset}
              title="Reset props"
              aria-label="Reset props">
              <RotateCcw size={13} />
            </Button>
          ) : null}
        </FloatingCard>
      </div>
    </div>
  );
}
