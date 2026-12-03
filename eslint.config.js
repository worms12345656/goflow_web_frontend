import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      "plugin:react/recommended", // Sử dụng quy tắc mặc định của React
    ],
    files: ["**/*.{ts,tsx,js,jsx}"], // Bao gồm cả js và jsx
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      ecmaFeatures: {
        jsx: true, // Kích hoạt JSX
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      react: {}, // Thêm plugin React
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
          // Thêm option này để bỏ qua việc cảnh báo khi khai báo mà không sử dụng
          ignoreUnusedVariables: true,
        },
      ],
      "react/jsx-filename-extension": [
        "warn",
        { extensions: [".js", ".jsx", ".tsx", ".ts"] },
      ], // Cho phép JSX trong file .js
    },
    settings: {
      react: {
        version: "detect", // Tự động phát hiện phiên bản React
      },
    },
    overrides: [
      {
        files: ["**/*.js"], // Áp dụng với file .js
        languageOptions: {
          ecmaFeatures: {
            jsx: true, // Bật JSX cho file .js
          },
        },
      },
    ],
  }
);
