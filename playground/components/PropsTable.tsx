import { Badge } from "@miguelraposo/fox-ui";
import styles from "./PropsTable.module.css";

export interface PropRow {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  description: string;
}

interface PropsTableProps {
  title?: string;
  props: PropRow[];
}

export function PropsTable({ title = "Props", props }: PropsTableProps) {
  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>{title}</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {props.map((row) => (
              <tr key={row.name}>
                <td>
                  <code className={styles.propName}>{row.name}</code>
                  {row.required && (
                    <Badge variant="primary" size="sm" className={styles.requiredBadge}>
                      required
                    </Badge>
                  )}
                </td>
                <td>
                  <code className={styles.propType}>{row.type}</code>
                </td>
                <td>
                  <code className={styles.propDefault}>{row.defaultValue ?? "—"}</code>
                </td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
