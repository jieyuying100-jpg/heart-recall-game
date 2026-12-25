import {defineConfig} from 'vite'

export default defineConfig({
  base:'./',
  server:{fs:{strict:true}},
  build:{outDir:'docs',target:'es2020', assetsInlineLimit:0, chunkSizeWarningLimit:800}
})
