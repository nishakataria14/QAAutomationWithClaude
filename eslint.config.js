const js = require('@eslint/js');
const globals = require('globals');
const playwright = require('eslint-plugin-playwright');

module.exports = [
  {
    ignores: [
      'node_modules/',
      'playwright-report/',
      'test-results/',
      'allure-report/',
      'allure-results/',
      'reports/',
    ],
  },
  js.configs.recommended,
  { languageOptions: { globals: { ...globals.node }, sourceType: 'commonjs' } },
  { ...playwright.configs['flat/recommended'], files: ['tests/**'] },
];
