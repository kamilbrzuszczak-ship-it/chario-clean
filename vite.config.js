import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    // Strona nie ma warstwy aplikacyjnej — jeden mały bundle wystarczy.
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
})
