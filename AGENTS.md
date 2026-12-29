# AGENTS.md

This file provides structured guidance for AI coding agents working on the **my-astro-blog** repository.
Modifying the AGENTS.md file is strictly prohibited.

## Project Overview

- **Name**: my-astro-blog  
- **Framework**: Astro (Static Site Generator)  
- **Package Manager**: pnpm  
- **Purpose**: Personal showcase site (static, Chinese only). It is no longer a blog.  
- Cloudflare Pages builds and deploys the site: `main` goes to production, and every other branch gets a public preview.  
- This file is meant to complement README.md by providing precise build, development, test, and style instructions.  
AGENTS.md is a machine-focused project descriptor that AI agents should read before performing any work.:contentReference[oaicite:1]{index=1}

## Dev Environment Setup

### Required Tools

- **Node.js**: version ≥ 24  
- **pnpm**: latest stable  
- **GitHub CLI** / **GitHub Codespaces** for remote development  
- Local development server via `pnpm run dev`

### Environment Setup Commands

1. Install dependencies:

```bash
pnpm install
```

2. Start local development server:

```bash
pnpm dev
```

3. Build for production:

```bash
pnpm build
```

4. Preview production build (local):

```bash
pnpm preview
```

### Code Structure
Use this outline when referencing files:
```txt
my-astro-blog
├── public/          # 静态资源（favicon、字体）
└── src/
    ├── components/  # 页头、页脚、Logo、<head>
    ├── layouts/     # 页面布局
    ├── pages/       # 页面：index、about、404
    ├── styles/      # 全局样式
    └── consts.ts    # 网站标题和描述
```

## 内容公开规则
- 本仓库是公开的，每个分支都会生成公开的预览网站
- 个人信息、简历、设备清单等内容，未经本人确认，不允许推送到任何分支

## 关于ダーク模式
- Card 永远比 Body 亮一点点
- Header和Footer 永远和 Body 有“边界感”

## You must strictly comply with the following rules.

- The commands I provide often mix Chinese, Japanese, and English. When encountering such multilingual instructions, you must fully understand them in detail before executing.
-You must organize the code according to the folder structure, and if you need to add any new folders, you must ask me first.
- 网站只提供中文，不做多语言
- 网站采用astro框架，你的代码实现必须符合astro的最佳实践
- 网站使用pnpm来管理项目，你必须也使用pnpm来管理这个web项目
- 不允许随意生成 .md 文档
- When you receive an instruction, you must fully understand it first, then perform task planning by breaking the instruction into subtasks, and complete them step by step.
- 实现的页面必须符合响应式
- 实现的页面必须符合浏览器dark模式
- 这个平台是一个 Single Source of Truth
