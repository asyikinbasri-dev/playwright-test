import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{ts,js}"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,

      },
       parserOptions: {
       project: true,
      },
    },
  },

  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,

  {
    plugins: { playwright },
    rules: {
      ...playwright.configs["flat/recommended"].rules,

      // Optional stricter rules (nampak senior)
      "playwright/no-focused-test": "error",
      "playwright/no-wait-for-timeout": "warn",
    },
  },
]);