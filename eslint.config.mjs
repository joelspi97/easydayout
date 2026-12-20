import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { project } from './lint/project-rules.mjs';

const jsxA11y = nextVitals.find(({ plugins }) => plugins?.['jsx-a11y']).plugins['jsx-a11y'];
const alphabetical = { memberTypes: 'never', order: 'alphabetically' };
const scripts = ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'docs/private/**', 'next-env.d.ts']),
  {
    files: scripts,
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: 'error' },
    plugins: { '@stylistic': stylistic, project },
    rules: {
      '@stylistic/linebreak-style': ['error', 'unix'],
      '@stylistic/quotes': ['error', 'single'],
      'no-restricted-syntax': [
        'error',
        {
          message: 'Run the full test suite without focused, skipped or pending tests.',
          selector: 'CallExpression[callee.name=/^(fit|fdescribe|xit|xtest|xdescribe)$/], MemberExpression[object.name=/^(it|test|describe)$/][property.name=/^(only|skip|todo)$/]',
        },
        {
          message: 'Narrow the value instead of bypassing type checking with a double assertion.',
          selector: 'TSAsExpression > TSAsExpression.expression',
        },
      ],
      'no-unreachable': 'error',
      'project/no-comments': 'error',
      'project/sorted-destructuring': 'error',
      'sort-keys': ['error', 'asc', { ignoreComputedKeys: true }],
    },
  },
  {
    files: ['src/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    rules: { 'project/utility-classes': 'error' },
  },
  {
    files: scripts,
    ignores: [
      '{eslint,jest,next,stylelint}.config.{js,cjs,mjs,ts,mts,cts}',
      'src/app/**/{page,layout,template,loading,error,global-error,not-found,global-not-found,default,forbidden,unauthorized,icon,apple-icon,opengraph-image,twitter-image,sitemap,robots,manifest}.{js,jsx,ts,tsx}',
    ],
    rules: {
      'no-restricted-exports': ['error', {
        restrictDefaultExports: {
          defaultFrom: true,
          direct: true,
          named: true,
          namedFrom: true,
          namespaceFrom: true,
        },
      }],
    },
  },
  {
    files: ['**/*.{js,jsx,tsx}'],
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'jsx-a11y/alt-text': ['error', { img: ['Image'] }],
      'jsx-a11y/control-has-associated-label': ['error', { ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'] }],
      'react/jsx-sort-props': 'error',
      'react/no-unescaped-entities': ['error', { forbid: ['>', '"', '}'] }],
    },
    settings: { 'jsx-a11y': { components: { Link: 'a' } } },
  },
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['error', { allowTypedFunctionExpressions: false }],
      '@typescript-eslint/member-ordering': ['error', {
        default: 'never',
        interfaces: alphabetical,
        typeLiterals: alphabetical,
      }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/typedef': ['error', {
        arrayDestructuring: true,
        arrowParameter: true,
        memberVariableDeclaration: true,
        objectDestructuring: true,
        parameter: true,
        variableDeclaration: true,
      }],
    },
  },
]);
