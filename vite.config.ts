import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base 用 './'，构建产物可以放在任意子路径（GitHub Pages 项目页、对象存储目录）下。
// 如果以后接入单页路由，需要改成部署域名对应的绝对路径。
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
