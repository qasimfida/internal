import { fileURLToPath } from "url";
import { dirname } from "path";
import eslintPluginNode from "eslint-plugin-node";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintPluginUnusedImports from "eslint-plugin-unused-imports";

const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

export default [
  {
    files: ["**/*.{js,ts}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        process: "readonly",
        __dirname: "readonly",
        module: "writable",
        require: "readonly",
      },
    },
    plugins: {
      node: eslintPluginNode,
      prettier: eslintPluginPrettier,
      "unused-imports": eslintPluginUnusedImports,
    },
    rules: {
      "prettier/prettier": "error",
      "no-unused-vars": ["warn", { args: "none" }],
      "no-irregular-whitespace": "error",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "none",
          argsIgnorePattern: "^_",
        },
      ],
    },
    settings: {
      node: {
        allowModules: ["fs", "path"],
        resolvePaths: [__dirname],
        tryExtensions: [".js", ".json", ".node"],
      },
    },
  },
  {
    ignores: ["dist/**", "node_modules/**"],
  },
];
