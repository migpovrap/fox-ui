import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { libInjectCss } from "vite-plugin-lib-inject-css";
import preserveDirectives from "rollup-plugin-preserve-directives";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import type { Plugin as PostcssPlugin } from "postcss";

function wrapInUiLayer(): PostcssPlugin {
  return {
    postcssPlugin: "wrap-in-ui-layer",
    Once(root, { AtRule }) {
      const hasLayer = root.nodes.some(
        (node) => node.type === "atrule" && node.name === "layer" && node.params === "ui"
      );
      if (hasLayer) return;

      const nodesToWrap = root.nodes.filter(
        (node) =>
          !(node.type === "atrule" && (node.name === "font-face" || node.name === "charset"))
      );
      if (nodesToWrap.length === 0) return;

      const layer = new AtRule({ name: "layer", params: "ui" });
      for (const node of nodesToWrap) {
        node.remove();
        layer.append(node);
      }
      root.append(layer);
    },
  };
}

function emitStandaloneCss(): Plugin {
  return {
    name: "emit-standalone-css",
    generateBundle(_options, bundle) {
      const cssParts: string[] = [];
      for (const file of Object.values(bundle)) {
        if (file.type === "asset" && file.fileName.endsWith(".css")) {
          const source = typeof file.source === "string" ? file.source : file.source.toString();
          if (file.fileName.endsWith("tokens.css")) {
            cssParts.unshift(source);
          } else {
            cssParts.push(source);
          }
        }
      }

      const tokensSource = readFileSync(
        fileURLToPath(new URL("./src/tokens/tokens.css", import.meta.url)),
        "utf-8"
      );

      this.emitFile({
        type: "asset",
        fileName: "tokens.css",
        source: tokensSource,
      });

      this.emitFile({
        type: "asset",
        fileName: "styles.css",
        source: cssParts.join("\n"),
      });
    },
  };
}

const EXTERNAL_PACKAGES = [
  /^react($|\/)/,
  /^react-dom($|\/)/,
  /^date-fns($|\/)/,
  /^react-day-picker($|\/)/,
  /^react-icons($|\/)/,
  /^sonner($|\/)/,
  /^@fontsource-variable\/rubik($|\/)/,
];

export default defineConfig(({ mode }) => {
  const alias = {
    "@miguelraposo/fox-ui": fileURLToPath(new URL("./src/index.ts", import.meta.url)),
  };

  if (mode === "playground" || mode === "development") {
    return {
      base: process.env.VITE_BASE_PATH || "/",
      plugins: [react()],
      resolve: { alias },
      css: {
        postcss: {
          plugins: [wrapInUiLayer()],
        },
      },
      build: {
        outDir: "dist-playground",
        emptyOutDir: true,
      },
    };
  }

  return {
    plugins: [react(), libInjectCss(), preserveDirectives() as Plugin, emitStandaloneCss()],
    resolve: { alias },
    css: {
      postcss: {
        plugins: [wrapInUiLayer()],
      },
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
      copyPublicDir: false,
      cssCodeSplit: true,
      lib: {
        entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
        formats: ["es"],
      },
      rollupOptions: {
        external: EXTERNAL_PACKAGES,
        output: {
          preserveModules: true,
          preserveModulesRoot: "src",
          entryFileNames: "[name].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },
  };
});
