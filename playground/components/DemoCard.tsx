import React, { useState } from "react";
import { Card, Button } from "@miguelraposo/fox-ui";
import { FiCheck, FiCode, FiCopy } from "react-icons/fi";
import styles from "./DemoCard.module.css";

interface DemoCardProps {
  title: string;
  description?: string;
  code?: string;
  children: React.ReactNode;
}

export function DemoCard({ title, description, code, children }: DemoCardProps) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Card variant="flat" className={styles.demoCard}>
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
      <Card.Body>{children}</Card.Body>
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
