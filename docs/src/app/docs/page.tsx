import type { Metadata } from "next";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { CodeBlock } from "@/components/CodeBlock";
import GettingStarted, { frontmatter, toc } from "@/content/docs/index.mdx";

const mdxComponents = {
  ...defaultMdxComponents,
  CodeBlock,
};

export const metadata: Metadata = {
  title: frontmatter?.title ?? "Getting Started",
  description: frontmatter?.description,
};

export default function GettingStartedPage() {
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{frontmatter?.title ?? "Getting Started"}</DocsTitle>
      <DocsDescription>{frontmatter?.description}</DocsDescription>
      <DocsBody>
        <GettingStarted components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
