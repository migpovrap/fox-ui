declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { MDXComponents } from "mdx/types";
  import type { TOCItemType } from "fumadocs-core/toc";
  export const frontmatter: {
    title?: string;
    description?: string;
  };
  export const toc: TOCItemType[];
  const MDXContent: ComponentType<{ components?: MDXComponents }>;
  export default MDXContent;
}
