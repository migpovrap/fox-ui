"use client";

import React, { useState } from "react";
import { Modal } from "../Modal/Modal";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import { Field } from "../Field/Field";
import styles from "./InputDialog.module.css";

export interface InputDialogControlProps {
  value: string;
  onChange: (_nextValue: string) => void;
}

export interface InputDialogProps {
  /** Dialog open state */
  open: boolean;
  /** Dialog title */
  title: string;
  /** Input field label (optional) */
  label?: string;
  /** Input hint (optional) */
  hint?: string;
  /** Initial input value (optional) */
  initialValue?: string;
  /** Input placeholder text (optional) */
  placeholder?: string;
  /** Native HTML input type @default "text" */
  type?: React.HTMLInputTypeAttribute;
  /** Confirm button label */
  confirmLabel: string;
  /** Cancel button label */
  cancelLabel: string;
  /** Require non-empty value to confirm @default false */
  required?: boolean;
  /** Accessible label for the close button */
  closeLabel: string;
  /** Custom input control renderer */
  renderControl?: (_props: InputDialogControlProps) => React.ReactNode;
  /** onSubmit call when value is submitted */
  onConfirm: (_value: string) => void;
  /** Called when cancelled or closed */
  onCancel: () => void;
}

export function InputDialog({
  open,
  title,
  label,
  hint,
  initialValue = "",
  placeholder,
  type = "text",
  confirmLabel,
  cancelLabel,
  required = false,
  closeLabel,
  renderControl,
  onConfirm,
  onCancel,
}: InputDialogProps) {
  const [draft, setDraft] = useState<{ forOpen: boolean; text: string } | null>(null);
  const value = open && draft?.forOpen ? draft.text : initialValue;
  const setValue = (next: string) => {
    if (open) setDraft({ forOpen: true, text: next });
  };

  const isConfirmDisabled = required && value.trim().length === 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isConfirmDisabled) return;
    onConfirm(value);
  };

  const inputControl = renderControl ? (
    renderControl({ value, onChange: setValue })
  ) : (
    <Input
      type={type}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder={placeholder}
      autoFocus
    />
  );

  return (
    <Modal open={open} onClose={onCancel} title={title} closeLabel={closeLabel}>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          {label || hint ? (
            <Field label={label || ""} description={hint}>
              {inputControl}
            </Field>
          ) : (
            inputControl
          )}
        </div>
        <footer className={styles.actionGroup}>
          <Button variant="ghost" type="button" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="solid" color="primary" type="submit" disabled={isConfirmDisabled}>
            {confirmLabel}
          </Button>
        </footer>
      </form>
    </Modal>
  );
}
