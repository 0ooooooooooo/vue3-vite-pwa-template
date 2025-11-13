import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'


// 说明：
// - public/ 下的文件将原样拷贝到打包输出根目录（/），
// 因此 sw.js 可在 /sw.js 路径注册，作用域覆盖整站。
export default defineConfig({
plugins: [vue()],
})