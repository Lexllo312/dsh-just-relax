# Architecture

本文档记录 `dsh-just-relax` 的模块职责、DeepSeek Harness `dsh-v0.3.0-rc.2` 宿主契约、核心状态机与边界回归清单。

## 模块职责总览

| 路径 | 职责 |
| --- | --- |
| [src/client/index.ts](src/client/index.ts) | 客户端插件入口：原子注册 `just-relax` 词典、启动皮肤叠层控制器、订阅语言变化、向 `conversation.input.dock` 注册回退卡片。 |
| [src/client/types.ts](src/client/types.ts) | 全项目共享 TypeScript 契约（游戏状态、`BoardDims`、HUD 快照、DSH `Context` / `SessionListState` 接口）。 |
| [src/client/assets.ts](src/client/assets.ts) | 内联 data-URI 精灵图（Egg、Ball、Rice）与无副作用懒加载 `createLazySprite()`。 |
| [src/client/i18n.ts](src/client/i18n.ts) | 中英文内建 UI 词典与语言判定工具。 |
| [src/client/heatmap.ts](src/client/heatmap.ts) | 纯函数网格尺寸计算、`SessionListState.byId` 活跃度聚合、日历起止与月份标签计算。 |
| [src/client/dom.ts](src/client/dom.ts) | DOM / 样式工具、主题色读取、Canvas 圆角绘制、焦点与阻塞弹窗检测、CSS `zoom` 换算。 |
| [src/client/games/snake.ts](src/client/games/snake.ts) | 贪吃蛇状态机（穿墙、按键加速与吃豆渐进加速、防反向自撞、暂停与绘制）。 |
| [src/client/games/breakout.ts](src/client/games/breakout.ts) | 打砖块物理引擎（逐面精确反弹、短棋盘砖块行数上限、暂停锁板、暗色模式白底足球绘制）。 |
| [src/client/games/loop.ts](src/client/games/loop.ts) | 统一 `requestAnimationFrame` 主循环、本地最高分持久化、键盘捕获与安全过滤（不拦截输入框、弹窗或组合快捷键）。 |
| [src/client/dock-card.ts](src/client/dock-card.ts) | 无皮肤场景下挂载于 `conversation.input.dock` 的 React 回退热力图与游戏容器组件。 |
| [src/client/skin-overlay.ts](src/client/skin-overlay.ts) | `dsh-claude-style` 热力图探测与叠层管理器（预览卡片排除、`column-flow` 测量、`zoom` 对齐、失活回收与重挂恢复）。 |
| [scripts/build.mjs](scripts/build.mjs) | 使用 `esbuild` 将 `src/client/index.ts` 打包为 `window.__ModuleLoader__.load({ id: 'dsh-just-relax', factory })` 格式的 `client.js`。 |
| [tests/](tests/ARCHITECTURE.md) | 覆盖 Snake、Breakout、Heatmap、打包集成生命周期与 DSH `v0.3.0-rc.2` 清单合规的自动化测试。 |

## 宿主契约（DeepSeek Harness `dsh-v0.3.0-rc.2`）

1. **模块加载与 React 19 契约**：`exports["./client"] -> ./client.js` 必须调用 `window.__ModuleLoader__.load({ id: 'dsh-just-relax', factory(require) { ... } })`，保持 `react` / `react/jsx-runtime` 为外部依赖（对齐宿主 React `^19.3.1` 模块表）且 `factory` 无顶层副作用；清单声明 `engines.node: "^24.22.3 || >=26.13.1"`、`engines.dsh: "^0.3.0-rc.2"` 与 `dsh.manifestVersion: 1`。
2. **槽位与钩子契约**：
   - 挂载点：`conversation.input.dock`（同时覆盖空白首页与会话输入栏，组件内根据 `session.blank` 仅在空白页显示回退热力图）。
   - 声明 `locale: 'just-relax'` 以自动注入版本追踪的 `t` 翻译函数。
   - `useSessions` / `useSession` 均为 `useSyncExternalStoreWithSelector`，调用时**必须**传入 selector。
   - 兼容 `SessionListState.byId` 结构并跳过 `blank === true` 的空白会话。
3. **国际化契约**：使用 `ctx.locale.register('just-relax', { en, zh })` 原子注册，并通过 `ctx.locale.subscribe` 驱动非 React 叠层 DOM 的即时文案刷新。
4. **macOS 桌面窗口拖拽契约**：交互按钮标记 `data-window-drag-controls`，游戏画布标记 `data-window-drag-exclude`。
5. **插件商店展示契约**：`icon.svg`（36×36 透明底）、`docs/DETAIL.md` / `docs/DETAIL.zh.md`（单图 Markdown）与 `docs/preview.svg`（640×300）均禁止包含 `<script>`、`<style>`、`<text>`、`<image>`、`<foreignObject>`、`<animate*>` 及事件属性。

## 交互状态机

```mermaid
stateDiagram-v2
    [*] --> Detached: 插件初始化 / 无有效热力图
    Detached --> IdleEgg: 探测到真实首页热力图\n(或挂载空白页回退卡片)
    IdleEgg --> HoverTip: 鼠标悬停小蛋
    HoverTip --> IdleEgg: 鼠标移开
    IdleEgg --> PlayingSnake: 点击小蛋
    HoverTip --> PlayingSnake: 点击小蛋或安全按 Enter
    PlayingSnake --> PlayingBreakout: 切换打砖块
    PlayingBreakout --> PlayingSnake: 切换贪吃蛇
    PlayingSnake --> Paused: 按 Space
    PlayingBreakout --> Paused: 按 Space
    Paused --> PlayingSnake: 按 Space 继续
    Paused --> PlayingBreakout: 按 Space 继续
    PlayingSnake --> GameOver: 撞到自身或填满棋盘
    PlayingBreakout --> GameOver: 生命值归零
    GameOver --> PlayingSnake: 按 R / 点击重来
    GameOver --> PlayingBreakout: 按 R / 点击重来
    PlayingSnake --> IdleEgg: 按 Esc / 点击关闭
    PlayingBreakout --> IdleEgg: 按 Esc / 点击关闭
    Paused --> IdleEgg: 按 Esc / 点击关闭
    GameOver --> IdleEgg: 按 Esc / 点击关闭
    IdleEgg --> Detached: 连续 3 次探测丢失热力图\n(如离开首页或切换至 Models 标签)
```

## 关键边界与回归验证清单

- **设置页预览排除**：`.dsh-claude-home-sample` / `.dsh-claude-home-sample-panel` 必须被跳过，避免在设置页出现叠层。
- **`column-flow` 与页面 `zoom`**：`dsh-claude-style` 热力图采用 `grid-auto-flow: column`，间距测量需区分列步进与行步进，坐标与宽高需除以实际 `zoom`。
- **切页回收与重建**：离开首页后 `abandon()` 销毁旧 overlay，回到首页重新悬停小蛋时 tooltip 与按钮必须完整重建。
- **键盘与焦点隔离**：编辑框输入、`role="dialog"` 弹窗、`Ctrl+R` / `Cmd+R` 浏览器刷新、以及其他按钮获焦时的 `Enter` 均不得被插件劫持。
- **主题与暗色模式**：切换浅色/深色主题时活体 Canvas 背景实时刷新；Breakout 足球精灵先绘浅色底圆以保证暗色背景下清晰可见。
- **短棋盘与暂停防作弊**：4 行极小棋盘自动限制砖块行数并确保过关重生安全高度；暂停状态下拒绝挡板转向输入并忽略 `Space` 长按连发。
