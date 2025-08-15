import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import AutoImport from 'unplugin-auto-import/vite' // 自动导入vue中的组件
import Components from 'unplugin-vue-components/vite' // 自动导入ui-组件 比如 element-plus 等
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers' // 对应组件库引入，AntDesignVueResolver

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      // element-plus 按需导入
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      // 配置 elementPlus 采用 sass 样式配置系统
      resolvers: [ElementPlusResolver({importStyle:"sass"})],
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/css/index.scss" as *;`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
