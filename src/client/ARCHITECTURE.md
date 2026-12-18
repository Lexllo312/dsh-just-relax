<!-- Sync this file and root ARCHITECTURE.md when client modules change. -->
DeepSeek Harness 客户端插件源码目录，按职责拆分为类型、资源、i18n、热力图计算、DOM 适配、游戏引擎与双模式视图层。

- `index.ts`：插件入口（`inject`、`apply`），接线词典、皮肤叠层与 `conversation.input.dock` 槽位。
- `types.ts`：共享游戏、HUD、热力图与 DSH `v0.3.0-rc.4` 宿主类型契约。
- `assets.ts`：内联精灵数据与无副作用懒加载精灵工厂。
- `i18n.ts`：内置中英文 UI 词典与语言判定。
- `heatmap.ts`：纯函数网格几何与 `SessionListState.byId` 活跃度统计。
- `dom.ts`：主题色读取、Canvas 绘图辅助、焦点/弹窗拦截与 CSS `zoom` 换算。
- `dock-card.ts`：无皮肤时的 React 独立热力图与内嵌游戏容器。
- `skin-overlay.ts`：`dsh-claude-style` 热力图探测、定位叠层与生命周期管理。
- `games/`：Snake、Breakout 核心引擎与统一主循环。
