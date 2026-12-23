import { createGenerator, type TypeTableProps } from "fumadocs-typescript";
import { Badge, Stack } from "@migpovrap/fox-ui";
import styles from "@/styles/components/TypeTable.module.css";

const generator = createGenerator();

function getDeclarationFileName(node: unknown): string {
  return (node as { path?: string } | undefined)?.path ?? "";
}

export async function TypeTable(props: TypeTableProps) {
  const inherited = new WeakSet<object>();
  const rawDocs = await generator.generateTypeTable(props, {
    transform(entry, _propertyType, propertySymbol) {
      const declarations = propertySymbol.declarations ?? [];
      const isFromNodeModules =
        declarations.length > 0 &&
        declarations.every((decl) => getDeclarationFileName(decl).includes("node_modules"));

      if (isFromNodeModules) inherited.add(entry);

      if (entry.simplifiedType === "union" && entry.type.length <= 120)
        entry.simplifiedType = entry.type;
    },
  });

  const docs = rawDocs.map((doc) => ({
    ...doc,
    entries: doc.entries.filter((entry) => !inherited.has(entry)),
  }));

  return (
    <Stack gap="sm">
      {docs.map((doc, docIdx) => (
        <div key={doc.name ?? docIdx}>
          {doc.name && docs.length > 1 ? <h3 className={styles.heading}>{doc.name}</h3> : null}

          <div className={styles.list}>
            {doc.entries.map((entry) => {
              const defaultTag = entry.tags.find(
                (tag) => tag.name === "default" || tag.name === "defaultValue"
              );
              const displayType =
                entry.type.length <= 64 ? entry.type : entry.simplifiedType || entry.type;

              return (
                <div key={entry.name} className={styles.row}>
                  <div className={styles.rowTop}>
                    <code className={styles.propName}>
                      {entry.name}
                      {entry.required ? "" : "?"}
                    </code>
                    {entry.required ? (
                      <Badge variant="primary" size="sm">
                        required
                      </Badge>
                    ) : null}
                    {entry.deprecated ? (
                      <Badge variant="danger" size="sm">
                        deprecated
                      </Badge>
                    ) : null}
                    <code className={styles.typeCode}>{displayType}</code>
                    {defaultTag?.text ? (
                      <span className={styles.defaultVal}>
                        = <code className={styles.defaultCode}>{defaultTag.text}</code>
                      </span>
                    ) : null}
                  </div>

                  {entry.description ? (
                    <p className={styles.description}>{entry.description}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <p className={styles.footnote}>
        Standard HTML attributes and <code className={styles.inlineCode}>ref</code> are also
        forwarded where applicable.
      </p>
    </Stack>
  );
}
