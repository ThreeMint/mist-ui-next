import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import { resolve } from 'path';

// export default defineConfig({
//      plugins: [
//         vue()
//     ],
//     resolve:{
//         alias:{
//             'mist-ui': resolve(process.cwd(), './')
//         }
//     }
// })
export default defineConfig(({command, mode, isSsrBuild, isPreview}) => {
    if(mode === 'development'){
        return {
            plugins: [
                vue()
            ],
            resolve:{
                alias:{
                    'mist-ui': resolve(process.cwd(), './')
                }
            },
            css: {
                //scss回退到@import后，忽略console警告
                preprocessorOptions: {
                    scss: {
                        silenceDeprecations: ['import']
                    }
                }
            }
        }
    } else {
        // build
        return {
            plugins: [
                vue()
            ],
            //作为静态资源服务的文件夹。
            // 该目录中的文件在开发期间在 / 处提供，
            // 并在构建期间复制到 outDir 的根目录，
            // 并且始终按原样提供或复制而无需进行转换。
            publicDir:false,
            build: { 
                outDir:'./lib',
                lib: {
                    entry: 'modules/mist-ui/index.js',
                    name: 'MistUI',
                    fileName: (format) => `mist-ui.${format}.js`,
                },
                rollupOptions: {
                    external: ['vue'],
                    output: {
                        globals: { vue: 'Vue' },
                    },
                },
            },
            resolve:{
                alias:{
                    'mist-ui': resolve(__dirname, './')
                }
            }
        }
    }
})