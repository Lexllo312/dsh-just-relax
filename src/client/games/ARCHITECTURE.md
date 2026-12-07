<!-- Sync this file and src/client/ARCHITECTURE.md when game engines change. -->
内置小游戏引擎与统一循环目录，所有游戏均实现 `MiniGame` 接口并支持确定性随机源注入以便单元测试。

- `snake.ts`：贪吃蛇状态机与渲染器（穿墙、按键加速与吃豆渐进加速、暂停、防反向自撞）。
- `breakout.ts`：打砖块物理与渲染器（逐面反射、暂停锁板、短棋盘砖块上限、暗色底圆足球）。
- `loop.ts`：统一 RAF 驱动循环、本地最高分持久化与安全键盘事件分发。
