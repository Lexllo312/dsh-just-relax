<!-- Sync this file and root ARCHITECTURE.md when build scripts change. -->
构建脚本目录，负责将模块化 TypeScript 源码编译为 DeepSeek Harness 可直接加载的零依赖单文件产物。

- `build.mjs`：通过 `esbuild` 将 `src/client/index.ts` 打包并包装为 `window.__ModuleLoader__.load` 形式的 `client.js`。
