import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'img/logo.png',
        'audio/loop.mp3',
        'fonts/circularweb-book.woff2',
        'fonts/general.woff2',
        'fonts/robert-medium.woff2',
        'fonts/robert-regular.woff2',
        'fonts/zentry-regular.woff2',
        'fonts/AnnieUseYourTelescope-Regular.ttf',
        'fonts/Dokdo-Regular.ttf'
      ],
      manifest: false,
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,mp3,woff,woff2,ttf}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/videos/hero-1.mp4'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'hero-video',
              expiration: { maxEntries: 1 },
              cacheableResponse: { statuses: [0, 200] }
            }
          },
          {
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: {
              cacheName: 'font-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] }
            }
          },
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'image-cache',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 14 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      }
    })
  ]
})
