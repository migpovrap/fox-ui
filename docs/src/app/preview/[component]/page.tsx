import { DOCS_CATALOG } from "@/components/demos/catalog";
import { PreviewClient } from "@/components/PreviewClient";

export function generateStaticParams() {
  return DOCS_CATALOG.map((item) => ({ component: item.id }));
}

export default async function PreviewPage(props: { params: Promise<{ component: string }> }) {
  const { component } = await props.params;
  return <PreviewClient component={component} />;
}
