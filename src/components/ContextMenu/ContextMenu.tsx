"use client";

import React, { useState } from "react";
import { Popover } from "../Popover/Popover";
import { DropdownMenuItem, DropdownMenuDivider } from "../DropdownMenu/DropdownMenu";
import dropdownStyles from "../DropdownMenu/DropdownMenu.module.css";

export interface ContextMenuTriggerProps {
  onContextMenu: React.MouseEventHandler;
}

export interface ContextMenuProps {
  /** Menu items or render function receiving a close callback */
  content: React.ReactNode | ((_close: () => void) => React.ReactNode);
  /** Target element or render function receiving trigger props */
  children: React.ReactNode | ((_props: ContextMenuTriggerProps) => React.ReactNode);
  /** Disable opening the context menu @default false */
  disabled?: boolean;
  /** Menu width in pixels or CSS length */
  width?: number | string;
  /** Title for bottom card header */
  mobileTitle?: string;
  /** Accessible label for the close button */
  closeLabel: string;
  /** Additional class name */
  className?: string;
}

export function ContextMenuRoot({
  content,
  children,
  disabled = false,
  width = 200,
  mobileTitle,
  closeLabel,
  className,
}: ContextMenuProps) {
  const [anchorPoint, setAnchorPoint] = useState<{ x: number; y: number } | null>(null);

  const handleContextMenu = (event: React.MouseEvent) => {
    if (disabled) return;
    event.preventDefault();
    setAnchorPoint({ x: event.clientX, y: event.clientY });
  };

  const close = () => setAnchorPoint(null);

  return (
    <>
      {typeof children === "function" ? (
        children({ onContextMenu: handleContextMenu })
      ) : (
        <div className={className} onContextMenu={handleContextMenu}>
          {children}
        </div>
      )}
      {anchorPoint && (
        <Popover
          isOpen={true}
          onClose={close}
          anchorPoint={anchorPoint}
          width={width}
          mobileDrawerTitle={mobileTitle}
          closeLabel={closeLabel}>
          <div role="menu" className={dropdownStyles.menuList} onClick={close}>
            {typeof content === "function" ? content(close) : content}
          </div>
        </Popover>
      )}
    </>
  );
}

export const ContextMenu = Object.assign(ContextMenuRoot, {
  Item: DropdownMenuItem,
  Divider: DropdownMenuDivider,
});
