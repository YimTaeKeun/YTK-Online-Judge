import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'
import { routes } from './src/routes'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: 'https://ac.ytkoj.org',
      dynamicRoutes: routes,
      exclude: ['/naver3999082bd498ed54f4368a8aa5b7d876'], // 네이버 소유권 확인 파일 제외
    })
  ],
})
