import js from '@eslint/js';
import typescriptEslintPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import eslintConfigPrettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import eslintPluginImportX from 'eslint-plugin-import-x';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // First configuration: Ignore specific directories to optimize linting performance
  {
    // Prevents unnecessary checks on generated or configuration files
    ignores: [
      'dist',
      'node_modules',
      'vite.config.ts',
      'eslint.config.js',
      'prettier.config.js',
      'tailwind.config.js',
    ],
  },
  // Comprehensive ESLint configuration for a TypeScript React project
  // Sets up parsing, environment, and coding standards to ensure code quality and consistency
  {
    // Language and parsing configuration: Enables modern JavaScript and TypeScript features
    languageOptions: {
      // Use TypeScript-specific parser for advanced type checking
      parser: tsParser,
      // @default "latest" Support the most recent JavaScript syntax
      ecmaVersion: 'latest',
      // This allows using browser-specific globals like window, document, etc.
      globals: globals.browser,
      // TypeScript parsing configuration
      parserOptions: {
        // Use the latest ECMAScript features
        ecmaVersion: 'latest',
        //default:'module', ES modules for imports/exports
        sourceType: 'module',
        projectService: true,
        // Enable JSX parsing (supports React/JSX syntax)
        ecmaFeatures: { jsx: true },
        // Specify TypeScript configuration files path
        // Helps ESLint understand the project's TypeScript setup
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        // Use the current file's directory as the root for TypeScript config
        tsconfigRootDir: import.meta.dirname,
      },
    },

    // Specify which files should be linted (all TypeScript and JavaScript files)
    files: ['**/*.{ts,tsx,js,jsx}'],

    // Project-specific settings for React and import resolution
    settings: {
      react: {
        // Automatically detect React version in the project
        version: 'detect',
      },
      'import/resolver-next': [
        createTypeScriptImportResolver({
          // Try resolving types even when there's no source code
          alwaysTryTypes: true,
          // Use the frontend TypeScript config for imports
          project: './tsconfig.app.json',
        }),
      ],
    },

    // Plugins to extend ESLint's capabilities with specialized rules
    plugins: {
      'typescript-eslint': typescriptEslintPlugin, // Enable TypeScript linting
      // 'import-x': eslintPluginImportX, //TODO
      'react-hooks': reactHooks, // Enable React Hooks linting rules
      'react-refresh': reactRefreshPlugin, // Enable React refresh linting
      react: reactPlugin, // Enable React linting rules
    },

    // Extends multiple recommended configurations for comprehensive linting
    extends: [
      // Basic JavaScript recommended rules
      js.configs.recommended,
      // Recommended React rules
      reactPlugin.configs.flat.recommended,
      // Modern (React 17+ )JSX transform rules
      reactPlugin.configs.flat['jsx-runtime'],
      // Add recommended React Hooks rules for the project
      // reactHooks.configs.flat.recommended, //TODO
      // TypeScript type-checked recommendations
      // ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.strictTypeChecked,
      // TypeScript style recommendations
      ...tseslint.configs.stylisticTypeChecked,
      // Import statement best practices
      eslintPluginImportX.flatConfigs.recommended,
      // TypeScript-specific import rules
      eslintPluginImportX.flatConfigs.typescript,
      // Ensure compatibility with Prettier formatting
      eslintConfigPrettier,
    ],

    // Custom rules to enforce project-specific coding standards
    rules: {
      // Add recommended React Hooks rules
      ...reactHooks.configs.recommended.rules,
      // Add JSX runtime rules
      ...reactPlugin.configs['jsx-runtime'].rules,

      //*  React */

      // Turning off the prop-types rule as we're using TypeScript for type checking
      'react/prop-types': 'off',

      // Warn if there are duplicate keys in JSX elements to help avoid rendering issues
      'react/jsx-key': ['warn', { warnOnDuplicates: true }],

      'react-refresh/only-export-components': [
        'warn', // Warn if non-component exports are made in React files
        { allowConstantExport: true }, // Allow constant exports like 'export const'
      ],

      // Enforce TypeScript naming conventions for type-related constructs
      '@typescript-eslint/naming-convention': [
        'warn', // Warn about TypeScript naming convention violations
        {
          selector: ['typeAlias', 'interface', 'class'],
          format: ['PascalCase'], // Enforce PascalCase for type aliases, interfaces, and classes
          leadingUnderscore: 'forbid', // Disallow leading underscores
          trailingUnderscore: 'forbid', // Disallow trailing underscores
        },
      ],
      // Enforces type safety in template literals (e.g. `${value}`).
      // Only allows strings and numbers (others must be explicitly converted).
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowNumber: true,
        },
      ],
    },
  },
);
