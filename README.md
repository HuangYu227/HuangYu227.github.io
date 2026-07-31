# HuangYu227 的博客

[![Deploy to GitHub Pages](https://github.com/HuangYu227/HuangYu227.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/HuangYu227/HuangYu227.github.io/actions/workflows/deploy.yml)

这是 [huangyu227.github.io](https://huangyu227.github.io/) 的源码，也是一个可供学习、fork 或用作 GitHub Template 的中文个人博客起点。

它使用 Astro 和 Markdown 构建，采用静态生成：没有数据库、后台、登录系统或第三方内容平台。推送到 `main` 后，GitHub Actions 会检查、构建并发布到 GitHub Pages。

## 功能

- 全宽原创封面、桌面双栏和移动端单栏阅读体验；
- Markdown 文章、标签、归档、草稿、目录和相邻文章导航；
- 本地静态搜索（标题、摘要与标签）、RSS、sitemap、404 和基础 SEO；
- 中文优先的站点配置，保留未来多语言扩展空间；
- 键盘快捷键 <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> 打开搜索。

## 技术栈

- [Astro](https://astro.build/) + TypeScript
- Markdown Content Collections
- 原生现代 CSS
- Fuse.js 本地搜索
- GitHub Actions + GitHub Pages

要求 Node.js `>= 22.12.0`。依赖由项目内的 `package-lock.json` 锁定；不需要全局安装 Astro。

## 本地运行

```bash
git clone https://github.com/HuangYu227/HuangYu227.github.io.git
cd HuangYu227.github.io
npm install
npm run dev
```

验证与生产构建：

```bash
npm run check
npm run build
npm run preview
```

## 写作与定制

- 个人资料、封面文案与社交链接：`src/config/site.ts`
- 文章：`src/content/blog/*.md`
- 页面、组件和样式：`src/pages/`、`src/components/`、`src/layouts/`、`src/styles/`
- 图片、图标和可直接访问的静态文件：`public/`

更完整的文章 frontmatter、写作流程和改造成自己博客的清单见 [写作与定制](docs/写作与定制.md)。

## 部署到 GitHub Pages

1. 在 GitHub 仓库 **Settings → Pages** 中，将 **Build and deployment / Source** 选为 **GitHub Actions**。
2. 推送到 `main` 分支，等待 `Deploy to GitHub Pages` 工作流完成。
3. 用户主页仓库 `HuangYu227.github.io` 会发布到 `https://huangyu227.github.io/`。

如需供他人直接复用，在仓库 **Settings → General → Template repository** 勾选该选项。模板使用者应先替换 `site.ts`、示例文章和公开图片，并保留许可证。

## 许可与致谢

本仓库代码采用 [MIT License](LICENSE)。文章和图片除非另有说明，版权归各自作者所有；复用前请确认权限。

页面信息架构受到 [Hux Blog](https://huangxuan.me/) 启发，但本项目的 Astro 组件、CSS、文案和图像均为重新实现，未复制其源码或素材。
