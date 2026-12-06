import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { bcelRateMiddleware } from './bcelRates.js'

function bcelRates(): Plugin {
  const attach = (middlewares: { use: (handler: ReturnType<typeof bcelRateMiddleware>) => void }) => {
    middlewares.use(bcelRateMiddleware())
  }
  return {
    name: 'bcel-rates',
    configureServer(server) {
      attach(server.middlewares)
    },
    configurePreviewServer(server) {
      attach(server.middlewares)
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/Laos_Project/' : '/',
  plugins: [bcelRates(), vue()],
  server: {
    host: '0.0.0.0',
    port: 19091,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:19090',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 19091,
  },
})
