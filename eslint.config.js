import css from "@eslint/css";
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

const noComments = {
  meta: {
    type: "problem",
    messages: {
      comment: "Comments are banned in this repository. Put the intent in names, tests, commit messages, or docs.",
    },
    schema: [
      {
        type: "object",
        properties: { templates: { type: "boolean" } },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const { sourceCode } = context;
    const reportAll = () => {
      for (const { loc } of sourceCode.getAllComments?.() ?? sourceCode.comments) {
        context.report({ loc, messageId: "comment" });
      }
    };
    const visitors = { Program: reportAll, StyleSheet: reportAll };
    if (context.options[0]?.templates) {
      visitors.TemplateElement = (node) => {
        if (/\/\/|\/\*/.test(node.value.raw)) context.report({ node, messageId: "comment" });
      };
    }
    return visitors;
  },
};

const local = { rules: { "no-comments": noComments } };

export default defineConfig([
  globalIgnores(["dist/", "portable/", ".local/"]),
  { linterOptions: { noInlineConfig: true } },
  {
    files: ["**/*.{js,jsx,mjs}"],
    plugins: { js, local, "react-hooks": reactHooks },
    extends: ["js/recommended"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    rules: {
      "local/no-comments": "error",
      "react-hooks/exhaustive-deps": "error",
      "react-hooks/rules-of-hooks": "error",
    },
  },
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["*.js", "tests/**/*.mjs", ".claude/**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["src/three/shaders.js"],
    rules: { "local/no-comments": ["error", { templates: true }] },
  },
  {
    files: ["**/*.css"],
    plugins: { css, local },
    language: "css/css",
    languageOptions: { tolerant: true },
    rules: { "local/no-comments": "error" },
  },
]);
