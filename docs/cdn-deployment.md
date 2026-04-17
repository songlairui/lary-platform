# CDN 静态资源托管方案

## 目标

构建后将静态资源（JS/CSS bundles、图片等）托管到 CDN，实现：
- 更快的全球分发
- 降低服务器负载
- 更好的缓存策略

## 推荐方案：Vercel 部署

TanStack Start 原生支持 Vercel 部署，自动处理 CDN 静态资源分发：

```bash
# 安装 Vercel adapter
npm i -D vercel

# 部署
vercel
```

Vercel 自动将静态资源分发到 Edge CDN，无需额外配置。

## 备选方案：Cloudflare Pages

1. 构建输出指向 Cloudflare R2 存储
2. 在 `vite.config.ts` 中配置 `base` 为 CDN URL：

```ts
export default defineConfig({
  base: process.env.CDN_URL || "/",
  // ...
});
```

3. 使用 `@cloudflare/vite-plugin` 进行部署

## 自托管 CDN 方案

如果使用 AWS CloudFront / 阿里云 CDN：

1. 构建时设置 `VITE_CDN_URL=https://cdn.example.com/`
2. 使用 vite-plugin-cdn 或手动上传 `.output/client/` 到 CDN
3. 服务器端渲染仍然在 Node.js 运行，但静态资源引用指向 CDN

## 构建输出结构

```
.output/
├── client/          # 静态资源 -> 上传到 CDN
│   ├── assets/
│   │   ├── index-<hash>.js
│   │   └── globals-<hash>.css
│   └── ...
└── server/          # SSR 服务器 -> 部署到 Node.js 托管
    └── index.mjs
```

## 下一步

根据董事会决定的产品方向和预算选择部署平台：
- **Vercel**：最简单，原生 TanStack Start 支持
- **Cloudflare Pages**：更便宜，R2 存储 + CDN 一体化
- **自托管**：最大灵活性，需要更多运维工作
