import "@/styles/globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import { SearchDialog } from "@/components/SearchDialog";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: {
    template: "%s | Fox UI",
    default: "Fox UI — React 19 Component Library",
  },
  description:
    "Standalone, domain-agnostic React 19 UI component library built with CSS Modules and CSS custom properties.",
  icons: {
    icon: `${basePath}/fox-icon.png`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <RootProvider
          theme={{ enabled: false, forcedTheme: "light", defaultTheme: "light" }}
          search={
            process.env.NODE_ENV === "production"
              ? { SearchDialog }
              : { options: { api: `${basePath}/api/search` } }
          }>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
