import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'

// Vite 4 emits each SVG as a separate request, even for tiny icon masks.
const inlineIcons = {
  name: 'inline-portfolio-icons',
  apply: 'build',
  enforce: 'pre',
  transform(css, id) {
    if (!id.endsWith('/src/assets/icons.css')) return
    return css.replace(/url\("(\.\/icons\/[\w-]+\.svg)"\)/g, (_, file) => {
      const path = resolve(dirname(id), file)
      this.addWatchFile(path)
      const svg = readFileSync(path, 'utf8').trim()
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    })
  },
}

export default defineConfig({
  plugins: [react(), inlineIcons],
  server: {
    proxy: {
      '^/api/portfolio-chat$': {
        target: 'https://wac-training.app.n8n.cloud',
        changeOrigin: true,
        rewrite: () => '/webhook/mahmoud-portfolio-chat',
        configure(proxy) {
          proxy.on('proxyReq', request => {
            request.removeHeader('cookie')
            request.removeHeader('authorization')
          })
        },
      },
    },
  },
})
