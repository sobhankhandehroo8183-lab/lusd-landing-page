import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: '/my-nft-project/', // ⚠️ اسم مخزن رو اینجا بذار (حساس به حروف بزرگ و کوچک)
  build: {
    assetsInlineLimit: 100000000, // همه چیز داخل یک فایل
    outDir: 'dist',
    emptyOutDir: true,
  }
})