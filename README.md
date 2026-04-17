# lary-platform

AI-native platform built with TanStack Start.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) + TanStack Router
- **RPC**: [oRPC](https://orpc.dev/) (type-safe full-stack RPC)
- **Auth**: [Better Auth](https://www.better-auth.com/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **UI**: [shadcn/ui](https://ui.shadcn.com/) + Tailwind CSS v4
- **Env**: [t3-env](https://env.t3.gg/)
- **AI**: [Vercel AI SDK](https://ai-sdk.dev/) (see decision below)
- **Database**: PostgreSQL

## AI SDK Decision

经过对比 Vercel AI SDK (@ai-sdk) 和 TanStack AI：

| 维度 | Vercel AI SDK | TanStack AI |
|------|--------------|-------------|
| 成熟度 | v6, 3年历史 | v0.10, 6个月 |
| React Hooks | useChat + useObject | 仅 useChat |
| Provider 支持 | 40+ | 9官方 + 5社区 |
| SSR 兼容性 | 无已知问题 | 存在构建bug |
| 社区支持 | 23k+ stars | 2.5k stars |
| Issue 管理 | 成熟 triage | 大部分无 labels |

**结论**: 使用 Vercel AI SDK。TanStack AI 虽然与 TanStack 生态更原生，但目前 bug 较多且支持不够成熟。

## Getting Started

```bash
npm install
cp .env.example .env  # 填写必要的环境变量
npm run dev
```

## Scripts

| 命令 | 描述 |
|------|------|
| `npm run dev` | 开发服务器 |
| `npm run build` | 生产构建 |
| `npm run test` | 运行测试 |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run lint` | ESLint 检查 |
| `npm run db:push` | 推送数据库 schema |
| `npm run db:generate` | 生成迁移文件 |
| `npm run db:studio` | 打开 Drizzle Studio |

## Project Structure

```
├── app.config.ts          # Vite 配置
├── components.json        # shadcn/ui 配置
├── drizzle.config.ts      # Drizzle ORM 配置
├── env.ts                 # t3-env 环境变量验证
├── src/
│   ├── client.tsx         # 客户端入口
│   ├── server.ts          # SSR 入口
│   ├── router.tsx         # 路由配置
│   ├── routeTree.gen.tsx  # 自动生成的路由树
│   ├── auth/              # Better Auth 配置
│   ├── db/                # Drizzle ORM schema + 连接
│   ├── server/            # oRPC 路由
│   ├── styles/            # 全局样式 (Tailwind)
│   ├── lib/               # 工具函数
│   └── components/        # UI 组件 (shadcn)
└── test/                  # 测试文件
```

## Deployment

静态资源通过 CDN 分发，详见 [docs/cdn-deployment.md](./docs/cdn-deployment.md)。
