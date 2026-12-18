# CLAUDE.md

本文件为 AI 编程助手与维护者提供 `dsh-just-relax` 的核心约束与工作流。

## 技术栈与目标版本

- **宿主契约**：DeepSeek Harness `dsh-v0.3.0-rc.4`（Web 客户端插件，React 19.3 运行时，兼容 `dsh-claude-style` 首页热力图）
- **开发工具链**：TypeScript 7（严格模式）+ `esbuild`（打包为单文件 `client.js`）+ Node.js 原生 `node:test`
- **运行时约束**：**零运行时 `dependencies`**，仅外部依赖宿主注入的 `react`、`slots` 与 `locale`

## 常用命令

```bash
pnpm install        # 安装开发依赖（esbuild、typescript、@types/*）
pnpm run typecheck  # 严格 TypeScript 类型检查（tsc --noEmit）
pnpm run build      # 从 src/client/index.ts 打包生成根目录 client.js
pnpm run test       # 运行 tests/*.test.ts 单元、集成与规范合规测试
pnpm run check      # 提交前一键校验（typecheck + build + test）
```

## 开发规则

1. **单一源码源**：所有客户端逻辑修改必须在 `src/client/**/*.ts` 中完成，再执行 `pnpm run build` 生成根目录 `client.js`。
2. **先测试后提交**：任何功能或修复必须附带或更新 `tests/*.test.ts` 用例，且提交前 `pnpm run check` 必须全绿。
3. **宿主契约守恒**：
   - Slot 必须挂载到 `conversation.input.dock` 并声明 `locale: 'just-relax'`。
   - `ctx.locale.register('just-relax', { en, zh })` 必须原子注册，`useSessions` / `useSession` 必须传入 selector。
   - 可点击控件保留 `data-window-drag-controls`，游戏画布保留 `data-window-drag-exclude`（macOS 桌面窗口拖拽契约）。
4. **分形文档同步规则**：
   - 修改任何源码文件的输入、输出或职责时，必须同步更新该文件顶部 3 行注释、所在目录的 `ARCHITECTURE.md` 与根目录 `ARCHITECTURE.md`。

## 严禁事项

- 严禁直接手工编辑生成的 `client.js`。
- 严禁向 `package.json` 添加运行时 `dependencies` 或在 `client.js` 中引入任何 `node:*` 模块。
- 严禁在 `window.__ModuleLoader__.load` 的 `factory` 顶层产生副作用（如提前创建 `new Image()` 或写入 DOM）。
- 严禁破坏 `icon.svg`（36×36 透明底无禁标签）、`docs/DETAIL*.md`（单图 Markdown）与 `docs/preview.svg`（640×300 无禁标签）的插件商店规范。
- 严禁在 `dsh-claude-style` 设置页预览卡片（`.dsh-claude-home-sample`）上挂载彩蛋叠层。
