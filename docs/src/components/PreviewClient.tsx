"use client";

import { useEffect, useState } from "react";
import { Toaster } from "@migpovrap/fox-ui";
import { getPlaygroundEntry } from "@/components/demos";
import { getDefaultProps } from "@/components/demos/types";
import styles from "@/styles/components/PreviewClient.module.css";

export function PreviewClient({ component }: { component: string }) {
  const entry = getPlaygroundEntry(component);
  const [props, setProps] = useState<Record<string, unknown>>(() =>
    entry ? getDefaultProps(entry.controls) : {}
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "FOX_PLAYGROUND_PROPS" && data.component === component)
        setProps(data.props ?? {});
    };

    window.addEventListener("message", handleMessage);
    window.parent.postMessage({ type: "FOX_PLAYGROUND_READY", component }, window.location.origin);

    let lastOverlayOpen = false;
    const notifyOverlay = () => {
      const open = Boolean(document.querySelector('[role="dialog"], [aria-modal="true"]'));
      if (open !== lastOverlayOpen) {
        lastOverlayOpen = open;
        window.parent.postMessage(
          { type: "FOX_PLAYGROUND_OVERLAY", component, open },
          window.location.origin
        );
      }
    };
    const observer = new MutationObserver(notifyOverlay);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    const handlePointerDown = () => {
      window.parent.postMessage(
        { type: "FOX_PLAYGROUND_INTERACT", component },
        window.location.origin
      );
    };
    document.addEventListener("pointerdown", handlePointerDown, { capture: true });

    return () => {
      window.removeEventListener("message", handleMessage);
      document.removeEventListener("pointerdown", handlePointerDown, { capture: true });
      observer.disconnect();
    };
  }, [component]);

  if (!entry)
    return (
      <div className={styles.stage}>
        <p>Component &ldquo;{component}&rdquo; not found.</p>
      </div>
    );

  return (
    <div className={styles.stage}>
      <div className={styles.inner}>{entry.render(props)}</div>
      <Toaster position="bottom-left" />
    </div>
  );
}
