/* eslint-disable react-refresh/only-exports-components */
import { defineConfig } from 'eslint-define-config';
import reactPlugin from 'eslint-plugin-react-hooks';

export default defineConfig([
  {
    ignores: ['dist', 'build'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactPlugin,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
]);
