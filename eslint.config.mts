import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import noSecrets from "eslint-plugin-no-secrets";

export default defineConfig([
  {
    ignores: [
      "cdk.out/**/*"
    ],
  },
  {
    files: ["constructs/**/*.ts", "lambdas/**/*.ts", "src/**/*.ts"],
    plugins: { js, "no-secrets": noSecrets },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      "no-secrets/no-secrets": ["error", { "tolerance": 3.8 }]
    }
  },
  tseslint.configs.recommended,
]);
