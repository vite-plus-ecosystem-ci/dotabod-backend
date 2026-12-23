import { defineConfig } from 'vite-plus'

import oxfmtConfig from './oxfmt.config.js'
import tsdownConfig from './tsdown.config.js'

export default defineConfig({
  fmt: oxfmtConfig,
  lint: {
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      'vite-plus/vitest-matcher-types': 'error',
    },
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    options: { typeAware: true, typeCheck: true },
  },
  pack: tsdownConfig,
})
