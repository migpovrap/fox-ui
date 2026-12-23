import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { CopyButton } from "@migpovrap/fox-ui";
import styles from "@/styles/components/CodeBlock.module.css";

export function CodeBlock({
  code,
  lang = "tsx",
  seamless = false,
}: {
  code: string;
  lang?: string;
  seamless?: boolean;
}) {
  return (
    <div className={styles.wrapper}>
      <DynamicCodeBlock
        lang={lang}
        code={code}
        codeblock={{
          allowCopy: false,
          className: seamless ? `${styles.figure} ${styles.seamless}` : styles.figure,
        }}
      />
      <div className={styles.copyAction}>
        <CopyButton value={code} copyLabel="Copy code" size="sm" variant="solid" shape="default" />
      </div>
    </div>
  );
}
