// vite.utils.config.js
import { defineConfig } from "vite";
import { resolve } from "path";
import { readdirSync, statSync } from "fs";

// 自动获取 src 目录下所有的 js/ts 文件，排除指定文件
function getEntries() {
  const entries = {};
  const srcPath = resolve(__dirname, "src");

  function scanDir(dir) {
    const files = readdirSync(dir);

    files.forEach((file) => {

      const filePath = resolve(dir, file);
      const relativePath = filePath.replace(srcPath + "\\", "");

      // 跳过指定文件
      if (
        ["main.js", "App.vue"].includes(file) ||
        ["src/main.js", "src/App.vue"].includes(relativePath)
      ) {
        return;
      }

      if (statSync(filePath).isDirectory()) {
        scanDir(filePath);
      } else if (file.endsWith(".js") || file.endsWith(".ts")) {
        const entryName = relativePath.replace(/\.(js|ts)$/, "");
        entries[entryName] = filePath;
      }
    });
  }

  scanDir(srcPath);
  return entries;
}

export default defineConfig({
  publicDir: false,
  build: {
    outDir: "lib",
    lib: {
      entry: getEntries(),
      formats: ["es"],
      fileName: (_, entryName) => {
        return `${entryName}.js`;
      },
    },
    emptyOutDir: false,
    rollupOptions: {
      // 外部化依赖，不打包进库
      external: ["vue"],
      output: {
        preserveModules: true, // 保持文件结构
        preserveModulesRoot: "src", // 相对于 src 目录
      },
    },
  },
  resolve: {
    alias: {
      "mist-ui": resolve(__dirname, "./"),
    },
  },
});
