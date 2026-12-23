import { defineConfig } from '@playwright/test'

import { randomUUID } from 'node:crypto'
process.env.STUDIO_TEST_PASSWORD ??= randomUUID()

export default defineConfig({
  testDir: './tests',
  outputDir: './node_modules/.cache/portfolio-tests',
  use: { baseURL: 'http://127.0.0.1:4396' },
  webServer: [{
    command: 'node ../backend/fixture.mjs',
    url: 'http://127.0.0.1:4389/api/articles'
  }, {
    env: { EG_API: 'http://127.0.0.1:4389', STUDIO_TEST_PASSWORD: '' },
    command: 'npm run preview -- --host 127.0.0.1 --port 4396 --strictPort',
    url: 'http://127.0.0.1:4396'
  }]
})
