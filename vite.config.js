import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
  },
  ssgOptions: {
    entry: 'src/main.jsx',
    dirStyle: 'flat',
    formatting: 'none',
    beastiesOptions: false,
  },
})
