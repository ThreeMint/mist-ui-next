import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import { resolve } from 'path';

import Components from './components.json';

export default defineConfig({
    plugins: [
        vue()
    ],
    publicDir: false,
    build: {
        outDir: 'lib', // 统一出口，靠 lib.fileName 控制子路径
        lib: {
            entry: Components,
            formats: ['es'],
            fileName: (_, name) => `${name}.js`, // 输出到 lib/components/
        },
        emptyOutDir: false,// 不清空打包目录
        rollupOptions: {
            external: ['vue'],
            output: {
                globals: { vue: 'Vue' },
            },
        },
        minify: true, // 如需输出未压缩版本
    },
    resolve:{
        alias:{
            'mist-ui': resolve(__dirname, './')
        }
    }
})