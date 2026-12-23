import type { ReactNode } from "react";
import type * as PageTree from "fumadocs-core/page-tree";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { COMPONENTS_CATALOG, PRIMITIVES_CATALOG } from "@/components/demos/catalog";
import styles from "@/styles/components/DocsLayout.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const pageTree: PageTree.Root = {
  name: "Fox UI",
  children: [
    { type: "page", name: "Getting Started", url: "/docs/" },
    { type: "page", name: "Theming & Tokens", url: "/docs/theming/" },
    {
      type: "folder",
      name: "Primitives",
      defaultOpen: true,
      children: PRIMITIVES_CATALOG.map((item) => ({
        type: "page" as const,
        name: item.title,
        url: `/docs/primitives/${item.id}/`,
      })),
    },
    {
      type: "folder",
      name: "Components",
      defaultOpen: true,
      children: COMPONENTS_CATALOG.map((item) => ({
        type: "page" as const,
        name: item.title,
        url: `/docs/components/${item.id}/`,
      })),
    },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={pageTree}
      themeSwitch={{ enabled: false }}
      nav={{
        title: (
          <span className={styles.brand}>
            <img
              src={`${basePath}/fox-icon.png`}
              alt="Fox UI"
              width={24}
              height={24}
              className={styles.brandLogo}
            />
            <span className={styles.brandText}>Fox UI</span>
          </span>
        ),
        url: "/",
      }}
      sidebar={{
        footer: (
          <div className={styles.footer}>
            <div className={styles.socials}>
              <a
                href="https://github.com/migpovrap"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub">
                <FaGithub size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/miguelpraposo/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn">
                <FaLinkedin size={16} />
              </a>
              <a href="mailto:miguel.raposo@tecnico.ulisboa.pt" aria-label="Email">
                <FaEnvelope size={16} />
              </a>
            </div>
            <p className={styles.copyright}>© 2026 Miguel Raposo. All rights reserved.</p>
          </div>
        ),
      }}>
      {children}
    </DocsLayout>
  );
}
