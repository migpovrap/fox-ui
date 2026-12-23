import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CanvasPlayground } from "@/components/CanvasPlayground";
import { TypeTable } from "@/components/TypeTable";
import { DOCS_CATALOG, getDocMeta } from "@/components/demos/catalog";
import { Heading, Stack } from "@migpovrap/fox-ui";

export function generateStaticParams() {
  return DOCS_CATALOG.map((item) => ({
    category: item.category,
    component: item.id,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ category: string; component: string }>;
}): Promise<Metadata> {
  const { category, component } = await props.params;
  const meta = getDocMeta(category, component);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function ComponentDocPage(props: {
  params: Promise<{ category: string; component: string }>;
}) {
  const { category, component } = await props.params;
  const meta = getDocMeta(category, component);
  if (!meta) notFound();

  const categoryLabel = meta.category === "primitives" ? "Primitives" : "Components";

  const apiContent =
    meta.apiTypes.length > 0 ? (
      <Stack gap="md">
        {meta.apiTypes.map((api) => (
          <Stack key={`${api.path}:${api.name}`} gap="sm">
            {api.heading ? <Heading level={4}>{api.heading}</Heading> : null}
            <TypeTable path={api.path} name={api.name} />
          </Stack>
        ))}
      </Stack>
    ) : null;

  return (
    <CanvasPlayground
      name={meta.id}
      title={meta.title}
      description={meta.description}
      category={categoryLabel}
      apiContent={apiContent}
    />
  );
}
