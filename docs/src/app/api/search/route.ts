import { createSearchAPI } from "fumadocs-core/search/server";
import { DOCS_CATALOG } from "@/components/demos/catalog";

export const dynamic = "force-static";

const indexes = [
  {
    id: "getting-started",
    title: "Getting Started",
    description:
      "Standalone, domain-agnostic React 19 UI component library built with CSS Modules and CSS custom properties.",
    url: "/docs/",
    structuredData: {
      headings: [
        { id: "installation", content: "Installation" },
        { id: "quick-start", content: "Quick Start" },
        { id: "key-features", content: "Key Features" },
      ],
      contents: [
        { heading: "installation", content: "pnpm add @migpovrap/fox-ui React 19" },
        {
          heading: "quick-start",
          content: "Import components directly from @migpovrap/fox-ui inside @layer ui.",
        },
      ],
    },
  },
  {
    id: "theming",
    title: "Theming & Tokens",
    description:
      "Override any --ui-* CSS custom property in your unlayered globals.css — @layer ui guarantees your overrides always win.",
    url: "/docs/theming/",
    structuredData: {
      headings: [
        { id: "overriding-tokens-in-your-app", content: "Overriding Tokens in Your App" },
        { id: "core-design-tokens", content: "Core Design Tokens" },
      ],
      contents: [
        {
          heading: "core-design-tokens",
          content:
            "--ui-primary --ui-secondary --ui-bg --ui-surface --ui-fg --ui-border --ui-font --ui-radius",
        },
      ],
    },
  },
  ...DOCS_CATALOG.map((item) => ({
    id: `${item.category}-${item.id}`,
    title: item.title,
    description: item.description,
    url: `/docs/${item.category}/${item.id}/`,
    structuredData: {
      headings: [],
      contents: [{ heading: "", content: `${item.title} ${item.category} ${item.description}` }],
    },
  })),
];

const searchAPI = createSearchAPI("advanced", {
  indexes,
});

export function GET(request: Request) {
  return process.env.NODE_ENV === "production" ? searchAPI.staticGET() : searchAPI.GET(request);
}
