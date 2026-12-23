import type { Metadata } from "next";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { CodeBlock } from "@/components/CodeBlock";
import { TokenSwatches } from "@/components/TokenSwatches";
import Theming, { frontmatter, toc } from "@/content/docs/theming.mdx";

const mdxComponents = {
  ...defaultMdxComponents,
  CodeBlock,
  TokenSwatches,
};

export const metadata: Metadata = {
  title: frontmatter?.title ?? "Theming & Tokens",
  description: frontmatter?.description,
};

export default function ThemingPage() {
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{frontmatter?.title ?? "Theming & Tokens"}</DocsTitle>
      <DocsDescription>{frontmatter?.description}</DocsDescription>
      <DocsBody>
        <Theming components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
