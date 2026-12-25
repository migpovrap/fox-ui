export default {
  "*.{ts,tsx,js,jsx,mjs,cjs}": "eslint --config config/eslint/eslint.config.mjs --fix",
  "*.{ts,tsx,js,jsx,mjs,cjs,json,css,md,yml,yaml}":
    "prettier --config config/prettier/.prettierrc.json --ignore-path config/prettier/.prettierignore --write",
};
