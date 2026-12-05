import { defineConfig, globalIgnores } from "eslint/config";
import eslintJs from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintReact from "@eslint-react/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import validateFilename from "eslint-plugin-validate-filename";

export default defineConfig([
  globalIgnores([
    "**/node_modules/**",
    "**/dist/**",
    "**/dist-playground/**",
    "pnpm-lock.yaml",
    "**/*.lock",
    "**/*.md",
    "**/*.yml",
    "**/*.yaml",
  ]),

  {
    files: ["**/*.{js,jsx,ts,tsx}"],

    extends: [
      eslintJs.configs.recommended,
      tseslint.configs.recommended,
      eslintReact.configs["recommended-typescript"],
    ],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        sourceType: "module",
        projectService: {
          allowDefaultProject: ["eslint.config.mjs", "vite.config.ts"],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },

    plugins: {
      "validate-filename": validateFilename,
    },

    rules: {
      "validate-filename/naming-rules": [
        "error",
        {
          rules: [
            { case: "pascal", target: "**/components/**" },
            { case: "camel", target: "**/utils/**", patterns: "^(cn|use[A-Z])" },
          ],
        },
      ],

      "max-len": [
        "error",
        {
          code: 100,
          tabWidth: 2,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
          ignoreComments: true,
          ignoreTrailingComments: true,
        },
      ],

      "no-console": ["error", { allow: ["error", "warn"] }],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-irregular-whitespace": "error",

      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },

  eslintConfigPrettier,
]);
