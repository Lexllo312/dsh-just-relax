<!-- Sync this file and root ARCHITECTURE.md when test suites change. -->
基于 Node.js 原生 `node:test` 的永久自动化测试套件，覆盖核心游戏逻辑、热力图算法、打包产物集成与 DSH 清单规范。

- `snake.test.ts`：贪吃蛇边界、速度曲线、暂停与自撞单元测试。
- `breakout.test.ts`：打砖块碰撞反射、暂停锁板、短棋盘与过关单元测试。
- `heatmap.test.ts`：网格尺寸、`SessionListState.byId` 聚合与月份标签单元测试。
- `integration.test.ts`：在模拟浏览器与 DSH 宿主 VM 中执行真实 `client.js` 的全生命周期集成测试。
- `manifest.test.ts`：验证 `package.json`、`locale/*.json`、`icon.svg` 与 `docs/` 符合 `dsh-v0.3.0-rc.2` 规范。
