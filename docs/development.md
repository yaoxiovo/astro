# 本地开发、脚本与质量门禁

## 1. 环境要求

- **Node.js**：22+
- **包管理器**：`pnpm@9.14.4`（仓库通过 `packageManager` 声明并由 Corepack 管理）
- 仓库使用 `pnpm.patchedDependencies` 应用 `patches/astro.patch`，请勿使用 `npm` 安装依赖以免跳过补丁。

## 2. 协作与构建约束

- **禁止运行本地构建**：不要在本地执行 `pnpm build`、`pnpm prebuild`、`astro build`、`vite build` 或 `wrangler` 构建命令。
- 完整构建与部署统一由 GitHub Actions 远端 CI 执行（见 `.github/workflows/deploy.yml` 与 [完整博客部署说明](./full-blog-deployment.md)）。
- 密钥仅存放于平台 Secrets 或受限环境配置，禁止提交到仓库。

## 3. 常用命令

| 命令 | 说明 |
| :--- | :--- |
| `pnpm dev` / `pnpm start` | 生成 Wiki 历史、官印与专题元数据后启动本地开发服务器 |
| `pnpm test` | 运行 `tests/*.test.mjs` 单元测试（基于 `node:test`） |
| `pnpm run lint:ci` | Biome 检查 `src/`、`scripts/`、`tests/` 与 `astro.config.mjs`（CI 门禁） |
| `pnpm run format` | Biome 自动格式化（Tab 缩进、双引号、排序 import） |
| `pnpm run type-check` | 执行 `tsc --noEmit --isolatedDeclarations` |
| `pnpm run check:quality` | 运行内容静态分析与质量门禁脚本 |
| `pnpm new-post <slug>` | 创建新博客文章模板 |
| `pnpm clean` | 清理未引用图片资源 |

## 4. 远端 CI 工作流

- **`.github/workflows/ci.yml`**：快速质量门禁，依次执行 `pnpm install --frozen-lockfile`、`pnpm run lint:ci`、`pnpm exec astro sync`、`pnpm test`、`pnpm run type-check`。
- **`.github/workflows/deploy.yml`**：远端执行完整构建，通过增量 `rsync` 将 `dist/` 原子发布至生产源站，并在本机健康检查失败时自动回滚。
- **其他工作流**：`deploy-blog-api.yml`、`deploy-bot.yml`、`worker-typecheck.yml`、`broadcast-newsletter.yml`、`weekly-digest.yml`、`submit-urls.yml`。

## 5. 常用自动化脚本（`scripts/`）

- `generate-wiki-history.mjs`：基于完整 Git 历史生成 Wiki 修订历史数据。
- `generate-wiki-special.mjs`：生成 Wiki 维护页与专题聚合数据。
- `generate-official-seal.mjs`：生成官方防伪印章元数据。
- `content-quality-gate.mjs`：Markdown 排版规范、死链锚点与可读性评分门禁。
- `import-comic.mjs`：导入漫画清单与章节数据。
- `submit-urls.js`：向搜索引擎提交高价值站点 URL。
