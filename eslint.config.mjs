import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)

const compat = new FlatCompat({ baseDirectory: __dirname })

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  // ── Global rules ──────────────────────────────────────
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any':         'warn',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      'import/prefer-default-export': 'off',
      'no-new':                       'off',
    },
  },

  // ── Three.js / canvas files ───────────────────────────
  // R3F v8 + @types/react 19 incompatibility requires @ts-nocheck.
  // ESLint ban-ts-comment is disabled for this directory only.
  {
    files: [
      'src/components/three/**/*.tsx',
      'src/components/three/**/*.ts',
      'src/components/animations/**/*.tsx',
      'src/components/animations/**/*.ts',
    ],
    rules: {
      '@typescript-eslint/ban-ts-comment':   'off',
      '@typescript-eslint/no-explicit-any':  'off',
      '@typescript-eslint/no-unused-vars':   'warn',
      'react-hooks/exhaustive-deps':         'warn',
      '@typescript-eslint/consistent-type-imports': 'off',
    },
  },

  // ── Type declaration files ────────────────────────────
  {
    files: ['src/types/**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-namespace':          'off',
    },
  },

  // ── Ignore ────────────────────────────────────────────
  {
    ignores: ['.next/**', 'node_modules/**', 'dist/**'],
  },
]

export default eslintConfig
