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
  open: boolean;
  title: string;
  label?: string;
  hint?: string;
  initialValue?: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  confirmLabel: string;
  cancelLabel: string;
  closeLabel: string;
  renderControl?: (_props: InputDialogControlProps) => React.ReactNode;
  onConfirm: (_value: string) => void;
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

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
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
          <Button variant="solid" color="primary" type="submit">
            {confirmLabel}
          </Button>
        </footer>
      </form>
    </Modal>
  );
}
