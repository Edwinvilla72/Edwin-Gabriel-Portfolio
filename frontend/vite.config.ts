import { defineConfig } from 'vite'

const proxy = { '/api': process.env.EG_API || 'http://127.0.0.1:4388' }
export default defineConfig({
  server: { proxy, fs: { allow: ['.'], deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/lab/**', '**/assets/models/**'] } },
  preview: { proxy },
  plugins: [{
    name: 'exclude-experiment',
    apply: 'build',
    generateBundle(_, bundle) {
      for (const entry of Object.values(bundle)) {
        const paths = entry.type === 'chunk' ? Object.keys(entry.modules) : [entry.fileName]
        if (paths.some(path => /\/lab\/|\/three\/|WiiMenu\.tsx|\.gl(tf|b)\b/i.test(path))) {
          this.error('Experimental assets cannot ship with the portfolio.')
        }
      }
    }
  }]
})
