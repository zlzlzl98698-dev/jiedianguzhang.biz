# DEPLOYMENT.md — Apache 静态部署与性能运维指南

## 1. 构建产物说明

执行 `npm run build` 后生成纯静态目录 `dist/`，包含：
- 全站所有路由静态 HTML（遵循 `trailingSlash: 'always'` 目录结构 `*/index.html`）
- `dist/sitemap-index.xml` 及 `dist/sitemap-0.xml`
- `dist/robots.txt`、`dist/rss.xml`、`dist/404.html`
- `dist/pagefind/` 全站静态倒排搜索索引与前端 UI 资源
- `dist/.htaccess`（由 `public/.htaccess` 自动复制）

## 2. Apache 虚拟主机配置要求

1. 将 Apache 虚拟主机 `DocumentRoot` 指向部署的 `dist/` 内容目录。
2. 启用以下 Apache 模块：
   - `mod_rewrite`（用于 HTTPS 跳转、去除 `www.`、统一尾部斜杠及旧路由 301 重定向）
   - `mod_expires` 与 `mod_headers`（静态资源 1 年长效缓存，HTML/XML/JSON 10 分钟重验证）
   - `mod_deflate`（及可选 `mod_brotli`）压缩文本、CSS、JS 与 SVG 响应。
3. 确保 `<Directory>` 允许 `.htaccess` 生效（`AllowOverride All`）。

## 3. 已内置的重定向与容错规则（`.htaccess`）

- 404 错误页面映射至 `/404.html`。
- 强制 `https://jiedianguzhang.biz/` 规范域名。
- 预留旧路由 301 规则：`/brand/* -> /brands/*`、`/client/* -> /clients/*`、`/diagnostic -> /diagnose/`。

## 4. 上线后搜索接入建议

- 在 Google Search Console 与 Bing Webmaster Tools 提交 `https://jiedianguzhang.biz/sitemap-index.xml`。
- 定期导出真实查询词与点击数据回填至 `data/seo/search-performance.json` 与 `data/seo/content-backlog.json` 指导 Phase 2 扩充。
