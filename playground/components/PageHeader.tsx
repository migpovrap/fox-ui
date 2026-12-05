import { Heading, Text } from "@miguelraposo/fox-ui";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className={styles.pageHeader}>
      <Heading level={1}>{title}</Heading>
      <Text variant="muted" size="md">
        {description}
      </Text>
    </header>
  );
}
