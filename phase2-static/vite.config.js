// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/web-training-2026/phase2-static/', // ✅ 这里填你的 GitHub 仓库名称，前后都要有斜杠
})