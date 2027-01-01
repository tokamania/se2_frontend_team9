/**
 * ESLint flat configuration for the UniRide AUTH React frontend and Cypress E2E suite.
 */
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

/**
 * Global variables available inside Cypress end-to-end specs and configuration.
 */
const cypressGlobals = {
  ...globals.browser,
  ...globals.node,
  ...globals.mocha,
  cy: 'readonly',
  Cypress: 'readonly',
  expect: 'readonly',
  assert: 'readonly',
}

/**
 * Builds the base ESLint ruleset for React source files (.js, .jsx).
 */
function createReactConfig() {
  return {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  }
}

/**
 * Builds the ESLint override block for Cypress E2E test files and config.
 */
function createCypressConfig() {
  return {
    files: ['cypress/**/*.js', 'cypress.config.js'],
    languageOptions: {
      globals: cypressGlobals,
    },
    rules: {
      'no-unused-vars': ['error', { args: 'none' }],
    },
  }
}

// Combine global build ignores with the React and Cypress configuration blocks.
export default defineConfig([
  globalIgnores(['dist']),
  createReactConfig(),
  createCypressConfig(),
])
