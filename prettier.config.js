// prettier.config.js, .prettierrc.js, prettier.config.mjs, or .prettierrc.mjs

/**
 * @see https://prettier.io/docs/en/configuration.html
 * @type {import("prettier").Config}
 */
const config = {
  // * General Formatting

  // Add semicolons at the end of statements
  semi: true,
  // Use single quotes for strings instead of double quotes
  singleQuote: true,
  // Set the number of spaces per indentation level to 2
  tabWidth: 2,
  // Use spaces for indentation (not tabs)
  useTabs: false,
  // Set the maximum line length to 80 characters before wrapping lines
  printWidth: 80,

  // * Arrow Function Parentheses

  // Always include parentheses around parameters in arrow functions, even if there is only one parameter
  arrowParens: 'always',

  // * JSX Specific

  // Use single quotes in JSX attributes
  jsxSingleQuote: true,

  // * Object/Array Formatting

  // Add trailing commas wherever possible (e.g., in objects, arrays, function parameters,)
  trailingComma: 'all',
  // Add spaces between brackets in object literals, arrays, etc.
  bracketSpacing: true,
  // Put the closing bracket of JSX elements on the same line as the last prop (false keeps it on a new line)
  bracketSameLine: false,

  // * Import Sorting (requires @trivago/prettier-plugin-sort-imports)

  // Configure the parser plugins to properly handle advanced syntax features in import statements
  // These plugins enable Prettier to understand and correctly format modern JavaScript/TypeScript and JSX syntax.
  // - 'classProperties': Ensures Prettier handles class properties within JavaScript and TypeScript classes.
  // - 'typescript': Enables Prettier to correctly parse and format TypeScript-specific syntax like types, interfaces, and type annotations.
  // - 'jsx': Enables Prettier to correctly parse and format JSX code (used in React).
  importOrderParserPlugins: ['classProperties', 'typescript', 'jsx'],

  // Ensure that import groups are separated by a blank line
  importOrderSeparation: true,

  // Sort import specifiers (e.g., properties in named imports) alphabetically
  importOrderSortSpecifiers: true,

  // Sort imports case-insensitively (ignores whether letters are uppercase or lowercase)
  importOrderCaseInsensitive: true,

  // Configure Prettier plugins
  plugins: [
    // Prettier plugin for sort-imports
    '@trivago/prettier-plugin-sort-imports',
    // Prettier plugin for tailwindcss
    'prettier-plugin-tailwindcss',
  ],

  // Specify the path to your Tailwind CSS entry file
  // This ensures the plugin processes your custom configurations and themes
  tailwindStylesheet: './src/index.css',

  importOrder: [
    // Specific order for imports from different project directories

    // Imports from '@/API/' directory come first
    '^@/API/(.*)$',

    // Imports from '@/assets/' directory come next
    '^@/assets/(.*)$',

    // Imports from '@/Components/' directory come next
    '^@/Components/(.*)$',

    // Imports from '@/Features/' directory come next
    '^@/Features/(.*)$',

    // Imports from '@/Pages/' directory come next
    '^@/Pages/(.*)$',

    // Imports from '@/Redux/' directory come next
    '^@/Redux/(.*)$',

    // Imports from '@/Types/' directory come next
    '^@/Types/(.*)$',

    // Imports from '@/Utils/' directory come next
    '^@/Utils/(.*)$',

    // Relative imports starting with '../' come next
    '^[../]',

    // Relative imports starting with './' come next
    '^[./]',
  ],
};

export default config;
