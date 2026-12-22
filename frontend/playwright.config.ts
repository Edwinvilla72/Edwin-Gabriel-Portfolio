import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: './node_modules/.cache/portfolio-tests',
  use: { baseURL: 'http://127.0.0.1:4396' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4396 --strictPort',
    url: 'http://127.0.0.1:4396'
  }
})
