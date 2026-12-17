import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{jsx,tsx}"],
    rules: {
      "jsx-a11y/click-events-have-key-events": "error",
      "jsx-a11y/tabindex-no-positive": "error",
    },
  },
  globalIgnores(["coverage/**"]),
]);

export default eslintConfig;
