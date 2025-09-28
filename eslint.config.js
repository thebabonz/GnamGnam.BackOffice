// eslint.config.js
const { defineConfig } = require("eslint/config");
const js = require("@eslint/js");
const react = require("eslint-plugin-react");
const hooks = require("eslint-plugin-react-hooks");
const prettier = require("eslint-config-prettier");

module.exports = defineConfig([
  js.configs.recommended,
  {
    plugins: {
      react,
      "react-hooks": hooks,
    },
    rules: {
      ...react.configs.recommended.rules,
      ...hooks.configs.recommended.rules,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        browser: true,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  prettier, // disabilita regole che confliggono con Prettier
  {
    ignores: ["dist/*"],
  },
]);