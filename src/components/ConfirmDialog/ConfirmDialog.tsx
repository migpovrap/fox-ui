"use client";

import React from "react";
import styles from "./ConfirmDialog.module.css";
import { Modal } from "../Modal/Modal";
import { Button } from "../Button/Button";
import { cn } from "../../utils/cn";

export interface ConfirmDialogProps {
  /** Controls whether the dialog is open */
  open: boolean;
  /** Dialog header title */
  title?: React.ReactNode;
  /** Confirmation message body */
  message: React.ReactNode;
  /** Confirm button label */
  confirmLabel: string;
  /** Cancel button label */
  cancelLabel: string;
  /** Accessible label for the close button */
  closeLabel: string;
  /** Confirm action is destructive (danger) @default false */
  isDestructive?: boolean;
  /** onClick handler when confirmed */
  onConfirm: () => void;
  /** onClick handler called for cancels or closes */
  onCancel: () => void;
  /** Additional class name */
  className?: string;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  closeLabel,
  isDestructive = false,
  onConfirm,
  onCancel,
  className,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      closeLabel={closeLabel}
      title={title}
      size="sm"
      className={cn(styles.dialog, className)}>
      <div className={styles.message}>{message}</div>
      <footer className={styles.actions}>
        <Button variant="outline" onClick={onCancel} type="button">
          {cancelLabel}
        </Button>
        <Button variant={isDestructive ? "danger" : "primary"} onClick={onConfirm} type="button">
          {confirmLabel}
        </Button>
      </footer>
    </Modal>
  );
}
