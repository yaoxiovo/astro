---
title: "R2 Manager 正式发布：多账号 Cloudflare R2 虚拟存储池与自动调度中心"
published: 2026-12-22
description: "将多个 Cloudflare R2 账号统一管理并串联为按分组隔离的虚拟存储池，内置 10 GB 免费额度写锁保护、统一对外网关、OpenAPI 文档与 14 个本地 MCP 工具，源码已发布至 GitHub。"
tags:
  - Cloudflare
  - R2
  - MCP
  - Node.js
  - 自托管
category: 技术分享
draft: false
lang: "zh_CN"
related:
  - cloudflare-practical-guide
---

在上一篇 [Cloudflare 实用教程](/posts/cloudflare-practical-guide/) 里聊过，R2 最省心的地方在于**免出口流量费**，非常适合做图床、附件库和个人媒体存储。

但当账号和业务多起来之后，麻烦也会跟着出现：

- 每个账号的 S3 凭据散落在不同项目配置文件里，管理混乱、容易泄露；
- 单个账号 Standard 存储免费额度只有 **10 GB**，一不小心超量就会产生账单；
- 多个桶之间切换全靠手动改配置，读取和删除还要记住文件到底落在哪个账号、哪个桶里；
- 本地 AI Agent（如 Codex）想操作 R2，往往还得临时拼环境变量或写一次性脚本。

所以我把自己平时在用的这套 **R2 Manager（多账号管理与虚拟存储池调度中心）** 做了彻底去私有化整理，正式发布到了 GitHub：

::url{href="https://github.com/yaoxiovo/r2-manager-oss"}

仓库地址：<https://github.com/yaoxiovo/r2-manager-oss>

---

## 一、核心功能一览

### 1. 多账号凭据加密托管

- 支持按凭据、默认桶或辖区（默认 / EU / FedRAMP / US）为 Cloudflare R2 账号配置易于记忆的别名。
- 所有 S3 凭据与 Cloudflare API Token 在本地通过 **AES-256-GCM** 加密后写入 SQLite（`accounts.sqlite`），密钥独立保存在 `vault.key`（仅需成对备份并限制权限）。
- 网页后台和 MCP 接口只返回元数据，不会把明文密钥暴露给调用方。

### 2. 10 GB 免费额度监控与 9.9 GB 自动写锁

系统按 **Cloudflare Account ID** 去重统计 Standard 存储用量，默认保留 **100 MB 安全空间**，防止误超免费额度：

| 用量区间 | 状态 | 调度行为 |
| :--- | :--- | :--- |
| `0 ~ 9 GB` | 正常可写 | 按存储池策略正常参与写入调度 |
| `9 ~ 9.9 GB` | 容量告急 | 管理台与容量接口触发提醒，余量足够时仍可写入 |
| `≥ 9.9 GB` | 写入已锁定 | 禁止签发新的 PUT 写入链接（返回 `423`），自动切换下一可用节点；`GET` 与 `DELETE` 不受影响 |
| 清理后 `< 9.9 GB` | 自动恢复 | 刷新容量或下次写入校验检测到用量回落后，自动解除写锁并恢复参与调度 |

实际计费仍以 Cloudflare 按每日峰值计算的 GB-month 为准，但这层保护足以在日常上传时先拦住大多数意外超额。

### 3. 多账号虚拟存储池与自动路由

你可以把多个 R2 账号按 `poolGroup` 分组组成虚拟存储池，对外只面向统一的**逻辑键（`logicalKey`）**：

- **默认不加入调度池**：防止独立业务桶被意外写入，需要在账号编辑页显式勾选并配置默认桶。
- **双调度策略可切换**：
  - `sequential`（顺序串联填满）：按优先级（`0–9999`，越小越优先）填满当前主写节点后，无缝切换到下一个可用账号。
  - `most_free`（最大余量优先）：每次写入优先挑选安全可写余量最大的可用节点。
- **自动寻址与元数据索引**：本地 SQLite 维护 `(pool, logicalKey)` 到物理账号/桶的映射，并内置 `mediaType`、`tags`、`sha256` 去重、关键词检索、批量解析、聚合统计以及分片直传支持。

### 4. 独立对外网关与 OpenAPI 文档

管理后台与对外服务网关分端口运行，方便隔离公网入口与管理权限：

- **统一对象读取**：`GET /o/{pool}/{logicalKey}`（默认池简写 `/f/{logicalKey}`），支持 `Range`（`206`）、`ETag`（`304`）、`HEAD` 与可选 CORS。
- **公开读取按池开关（默认关闭）**：开启后附带 CDN 友好的缓存头（`public, max-age=3600, s-maxage=86400`），前面可接任意 CDN 或反向代理；未开启的池访问时必须携带 API Key，响应头标记 `private, no-store`。
- **细粒度 API Key**：`/v1/*` 接口使用 `r2k_...` Bearer Token 鉴权，服务端仅保存 **SHA-256 哈希**，支持按 `poolScope`（`*` 或单个池）与 `read / write / delete` 权限隔离。
- **内置文档站**：网关自带 `/docs` 交互文档页和 `/docs/openapi.json`（OpenAPI 3.1 规范），启动即可查阅。

### 5. 原生 Stdio MCP Server（14 个工具）

在部署主机上通过 Stdio 注册到支持 MCP 的本地 Agent 客户端后，无需再额外管理 API Key，即可直接查询余量或读写删存储池：

- **账号与容量（6 个）**：`r2_accounts`、`r2_capacity`、`r2_test`、`r2_buckets`、`r2_objects`、`r2_object_url`
- **虚拟存储池（8 个）**：`r2_pool_status`、`r2_pool_config`、`r2_pool_put_url`、`r2_pool_get_url`、`r2_pool_objects`、`r2_pool_index_stats`、`r2_pool_index_register`、`r2_pool_delete`

---

## 二、技术栈与架构特点

项目刻意保持克制，没有多余的构建步骤和重型外部依赖：

- **运行时**：Node.js `>= 22.13.0`（直接使用内置 `node:sqlite`，纯 ESM JavaScript）
- **核心依赖**：`fastify`、`@aws-sdk/client-s3`、`@aws-sdk/s3-request-presigner`、`@modelcontextprotocol/sdk`、`zod`
- **发布版本已彻底去私有化**：移除所有个人域名、默认业务桶与私有 SSO 绑定，仅保留标准配置与通用模板。

### 三种认证模式

为方便不同自托管场景，发布版提供三选一认证方式：

1. **`R2_ADMIN_TOKEN`（推荐自托管）**：至少 16 位访问口令，同时支持浏览器表单登录 Cookie 和 `/api/*` 的 `Authorization: Bearer`。
2. **可选 SSO（`R2_SSO_*`）**：兼容 OneTap / OIDC 风格的外部统一认证中心（四项参数必填，无私有默认回退）。
3. **`R2_LOCAL_PREVIEW=1`**：仅限本机 `127.0.0.1` 开发预览使用。

---

## 三、快速启动

```sh
git clone https://github.com/yaoxiovo/r2-manager-oss.git
cd r2-manager-oss
npm install

R2_ADMIN_TOKEN="请替换为至少16位的随机口令" \
R2_MANAGER_DATA_DIR=./.r2-data \
PORT=8796 \
PUBLIC_PORT=8797 \
npm start
```

启动后访问：

- 管理后台：`http://127.0.0.1:8796/`
- 对外网关文档站：`http://127.0.0.1:8797/docs`

仓库内同时提供了 `.env.example` 与 `deploy/` 部署模板（systemd unit、MCP 启动脚本及 Nginx HTTPS 反代示例），生产部署时只需补齐反向代理与 HTTPS 证书即可。

> **备份提醒**：请务必将 `R2_MANAGER_DATA_DIR` 下的 `accounts.sqlite` 与 `vault.key` 成对备份并设置受限权限，丢失 `vault.key` 将无法解密已保存的凭据。

---

## 四、许可协议与免责声明

- **作者**：瑶佳乐 (Yao Jiale)
- **协议**：[PolyForm Noncommercial License 1.0.0](https://github.com/yaoxiovo/r2-manager-oss/blob/main/LICENSE)（源码可用 / Source-Available）
  - **允许**：个人学习、研究、非商业自托管、Fork 与二次修改；
  - **禁止**：未经书面授权的任何商业用途（包括售卖、付费 SaaS / 托管服务等）；
  - 如需商业授权，请联系作者。
- **免责声明**：本项目仅提供多账号 Cloudflare R2 / S3 兼容存储的统一管理、容量监控与路由调度工具。使用者应自行确认其账号使用方式与存储策略符合 Cloudflare 及相关服务商的服务条款。

如果你正好也在折腾 Cloudflare R2 或本地 Agent 的存储接入，欢迎去仓库看看，遇到问题或有改进想法也欢迎提 Issue 或在评论区交流。
