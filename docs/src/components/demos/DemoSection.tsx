import React from "react";
import styles from "@/styles/components/DemoSection.module.css";

export function DemoSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      <div>{children}</div>
    </section>
  );
}

export function DemoStack({
  wide = false,
  children,
}: {
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? `${styles.stack} ${styles.stackWide}` : styles.stack}>{children}</div>
  );
}
