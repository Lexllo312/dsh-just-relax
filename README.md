# dsh-just-relax

DeepSeek Harness (`dsh-v0.3.0-rc.2`) 首页热力图彩蛋插件：点击热力图右上角的小蛋，即可直接在热力图网格上玩 **贪吃蛇（Snake）** 或 **打砖块（Breakout）**，休息片刻再继续干活。

## 效果预览

| 小蛋彩蛋入口 | 贪吃蛇（Snake） | 打砖块（Breakout） |
| :---: | :---: | :---: |
| ![悬停小蛋彩蛋](assets/screenshot-1-egg.png) | ![贪吃蛇游戏画面](assets/screenshot-2-snake.png) | ![打砖块游戏画面](assets/screenshot-3-breakout.png) |

## 特性概览

- **双模式自适应**：
  - 安装 `dsh-claude-style` 时，自动识别真实首页热力图（排除设置页预览卡片），按实际网格尺寸、`column-flow` 间距与页面 `zoom` 原地叠层。
  - 未安装皮肤时，在空白会话的 `conversation.input.dock` 槽位自动渲染一份基于真实历史会话的 53×7 年度活跃度热力图。
- **双内置小游戏**：
  - **贪吃蛇**：穿墙边界、按住方向加速、随得分渐进提速、防反向自撞、本地最高分持久化。
  - **打砖块**：逐面精确碰撞反弹、生命值与关卡递增、暂停锁定挡板、暗色模式高对比度足球精灵。
- **DeepSeek Harness `dsh-v0.3.0-rc.2` 深度对齐**：
  - 适配 React 19 客户端运行时、原子注册中英文词典并实时跟随语言切换（兼容 `getLocale` / `getSnapshot`）、跟随明暗主题实时更新画布背景、遵守 macOS 桌面窗口拖拽隔离属性、符合插件详情页与图标 SVG 规范。

## 5 分钟上手

### 本地开发与校验

环境要求：Node.js `^24.22.3 || >=26.13.1`（原生支持 `node --test` 运行 `.ts` 测试）与 pnpm 11+。

```bash
# 1. 安装开发依赖（零运行时依赖）
pnpm install

# 2. 类型检查 + 打包 client.js + 运行全量测试
pnpm run check
```

单独运行各步骤：

```bash
pnpm run typecheck  # tsc --noEmit
pnpm run build      # esbuild 打包 src/client/index.ts -> client.js
pnpm run test       # node --test tests/*.test.ts
```

### 在 DeepSeek Harness 中加载

根目录已预构建 `client.js` 与 `index.js`，可直接将本目录作为本地插件导入 DeepSeek Harness（`dsh-v0.3.0-rc.2` 或更高兼容版本）。发布或本地更新源码后请先执行 `pnpm run build` 刷新 `client.js`。

## 游戏操控

| 按键 / 操作 | 功能 |
| --- | --- |
| 点击小蛋（或悬停后按 `Enter`） | 启动小游戏 |
| `↑ ↓ ← →` / `W A S D` | 移动贪吃蛇（按住加速）或操控打砖块挡板 |
| `Space` | 暂停 / 继续 |
| `R` | 重新开始当前局（不拦截 `Ctrl+R` / `Cmd+R`） |
| `Esc` / 右上角关闭按钮 | 退出游戏回到热力图 |

## 目录结构

```text
dsh-just-relax/
├── index.js                 # 宿主侧空入口（插件像素均由客户端驱动）
├── client.js                # esbuild 生成的 DSH 客户端产物（勿手改）
├── cordis.patch.yml         # Cordis 插件挂载声明
├── icon.svg                 # 36x36 插件图标（符合 DSH SVG 规范）
├── assets/                  # 插件市场卡片图标与实机截图
├── screenshots.json         # dsh-market 插件市场详情截图清单
├── locale/                  # 插件元数据中英文词典（en.json / zh.json）
├── docs/                    # 插件管理器详情页（DETAIL.md / DETAIL.zh.md / preview.svg）
├── scripts/build.mjs        # esbuild -> window.__ModuleLoader__.load 打包脚本
├── src/client/              # TypeScript 客户端源码模块
│   └── games/               # Snake、Breakout 游戏引擎与统一 RAF 循环
├── tests/                   # node:test 单元、集成与规范合规测试
├── ARCHITECTURE.md          # 架构设计、宿主契约与状态机文档
└── CLAUDE.md                # AI 协作规范与约束清单
```

## 给 AI 的项目上下文

- **项目定位**：面向 DeepSeek Harness `dsh-v0.3.0-rc.2` 的纯 Web 彩蛋插件，零运行时依赖。
- **核心入口**：源码入口在 [src/client/index.ts](src/client/index.ts)，打包脚本在 [scripts/build.mjs](scripts/build.mjs)，最终产物为根目录 `client.js`。
- **关键契约**：阅读 [CLAUDE.md](CLAUDE.md) 了解严禁事项，阅读 [ARCHITECTURE.md](ARCHITECTURE.md) 了解模块边界、DSH 宿主接口和回归检查项。
- **修改验证**：每次改完代码必须运行 `pnpm run check`，确认类型检查、构建产物及全部测试通过。
