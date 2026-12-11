# Blog API 接口参考

`blog-api` Worker（默认线上入口 `https://blog-api.yaoxi.cloud`）提供博客查询、评论弹幕、本站账号、实时共读及邮件订阅能力，源码位于 `blog-api/src/index.js` 与 `blog-api/src/site-accounts.js`。

## 1. 通用规则

- **CORS**：所有 API 响应均返回 `Access-Control-Allow-Origin: *`，允许 `GET`、`POST`、`OPTIONS` 方法及 `Content-Type`、`Authorization`、`X-Requested-With` 请求头。
- **限流策略**：
  - 单 IP 常规窗口：60 秒内最多 60 次。
  - 全局常规窗口：60 秒内最多 600 次。
  - 订阅端点（`/api/newsletter/subscribe`）：单 IP 10 分钟内最多 5 次。
  - 留言端点（`/api/contact`）：单 IP 10 分钟内最多 3 次。
  - 触发限流返回 `429` 及 `Retry-After` 响应头。

## 2. 公开端点

| 方法与路径 | 说明 |
| :--- | :--- |
| `GET /` | API 文档与健康说明 |
| `GET /api/moments` | 参数化查询朋友圈动态 |
| `GET /api/comments` | 获取某篇文章已上墙内容（`?post=slug&kind=&p=&limit=&before=`） |
| `GET /api/danmaku` | 旧弹幕读取兼容层（代理至 `/api/comments`） |
| `GET /api/presence` | 实时共读快照（在线人数与段落热度） |
| `GET /api/presence/ws` | 实时共读 WebSocket 房间（Durable Object） |
| `POST /api/newsletter/subscribe` | 读者邮箱订阅，发送 Double Opt-in 激活邮件 |
| `GET /api/newsletter/verify` | 邮箱订阅激活确认链接 |
| `GET /api/newsletter/unsubscribe` | 邮箱订阅一键退订链接 |
| `POST /api/contact` | 访客留言提交（站长通报 + 访客自动回执） |

## 3. 登录态用户端点（Bearer SSO JWT）

需在 `Authorization: Bearer <token>` 中携带来自 `account.yaoxi.wiki` 的有效身份凭据。

| 方法与路径 | 说明 |
| :--- | :--- |
| `POST /api/comments/submit` | 发表评论或弹幕（含蜜罐、限流、去重与账号策略校验） |
| `POST /api/comments/delete` | 作者撤回自己的评论（软删除并记录审计流水） |
| `POST /api/danmaku/submit` | 旧弹幕投稿兼容层（字段映射 `kind=danmaku`） |
| `POST /api/account/sync` | 同步本人 SSO 基本资料至本站账号表 |

## 4. 管理员端点（`ADMIN_TOKEN`）

通过 `Authorization` 或 `X-Admin-Token` 请求头鉴权，禁止在 URL 查询参数中明文传递令牌。

| 方法与路径 | 说明 |
| :--- | :--- |
| `GET /api/comments/pending` | 获取待审评论/弹幕列表 |
| `POST /api/comments/moderate` | 审核状态流转（`approve` / `reject` / `delete` / `restore`） |
| `GET /api/comments/events` | 查询评论审核审计流水 |
| `POST /api/comments/migrate` | 旧 KV 弹幕一次性幂等迁移 |
| `GET /api/admin/accounts` | 管理员查询本站账号列表（`?q=&filter=&after=`） |
| `POST /api/admin/accounts/update` | 按版本并发安全更新本站账号策略并写入审计记录 |
| `GET /api/admin/accounts/events` | 查询指定账号的操作记录（`?sub=`） |
| `POST /api/newsletter/broadcast` | 新文章/动态批量邮件广播 |
| `POST /api/newsletter/weekly-digest` | 每周数据与精选周报推送 |

相关说明另见 [本站账号管理](./site-accounts.md) 与 [腾讯天御文本审核](./tencent-tms.md)。
