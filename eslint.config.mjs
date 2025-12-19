import { ESLint } from 'eslint';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-plugin-prettier/recommended';

export default {
  root: true,
  parser: tsParser,
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: new URL('.', import.meta.url).pathname,
    sourceType: 'module',
  },
  plugins: {
    '@typescript-eslint': tsPlugin,
    'prettier': prettier,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['eslint.config.mjs'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-floating-promises': 'warn',
    '@typescript-eslint/no-unsafe-argument': 'warn',
  },
};
