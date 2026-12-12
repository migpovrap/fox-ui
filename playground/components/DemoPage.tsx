import React, { useState } from "react";
import { Card, Button, Heading } from "@migpovrap/fox-ui";
import { FiCheck, FiCode, FiCopy } from "react-icons/fi";
import styles from "./DemoPage.module.css";

interface DemoPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function DemoPage({ title, description, children }: DemoPageProps) {
  return (
    <div className={styles.page}>
      <header>
        <Heading level={1}>{title}</Heading>
        <p className={styles.description}>{description}</p>
      </header>
      {children}
    </div>
  );
}

interface DemoCardProps {
  title: string;
  description?: string;
  code?: string;
  children: React.ReactNode;
}

function DemoCard({ title, description, code, children }: DemoCardProps) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Card variant="flat" className={styles.card}>
      <Card.Header
        title={title}
        description={description}
        action={
          code ? (
            <Button
              type="button"
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setShowCode((prev) => !prev)}>
              <FiCode size={14} />
              <span>{showCode ? "Hide code" : "Code"}</span>
            </Button>
          ) : undefined
        }
      />
      <Card.Body className={styles.body}>{children}</Card.Body>
      {code && showCode && (
        <div className={styles.codeSection}>
          <div className={styles.codeHeader}>
            <span className={styles.codeLang}>tsx</span>
            <button type="button" className={styles.copyBtn} onClick={handleCopy}>
              {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className={styles.codeBlock}>
            <code>{code}</code>
          </pre>
        </div>
      )}
    </Card>
  );
}

interface DemoResultProps {
  label: string;
  children: React.ReactNode;
}

function DemoResult({ label, children }: DemoResultProps) {
  return (
    <p className={styles.result}>
      {label} <strong>{children}</strong>
    </p>
  );
}

DemoPage.Card = DemoCard;
DemoPage.Result = DemoResult;
