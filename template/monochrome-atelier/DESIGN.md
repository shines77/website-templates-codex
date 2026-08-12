---
name: 黑白工作室
url: https://code-guo.cn/template/monochrome-atelier/
style: 极简作品集
colors:
  background: '#fdfdfb'
  primary: '#18181b'
  text: '#18181b'
typography:
  display: 'clamp(3.2rem, 7vw, 6.8rem)'
  body: '16px / 1.55'
spacing:
  base: 4px
  section: 96px
radius:
  card: 16px
motion:
  standard: '220ms ease'
---

# 黑白工作室 Design System

## 1. Visual Theme & Atmosphere

黑白大字、细线与留白优先。以“极简作品集”为主轴，将个人作品集组织成可快速扫读的首页和可深入阅读的博客页。页面保留明显的首页入口、清晰的项目路径与可直接触达的联系方式。

## 2. Color Palette & Roles

- Background: `#fdfdfb`，承载整体氛围。
- Primary: `#18181b`，仅用于 CTA、状态和关键视觉锚点。
- Text: `#18181b`，承担标题与正文的高对比阅读。
- Surface: 背景与白色混合的卡片层，用于区分内容组。

## 3. Typography Rules

- Display：大尺寸、紧凑字距，负责 Hero 的核心叙述。
- Heading：章节标题采用负字距以形成强层级。
- Body：16px、1.55 行高，保持中文段落可读。
- UI：12–14px，使用大写/字距只承载标签与元数据。

## 4. Component Stylings

- Navigation：粘性透明导航，桌面展示六项路径，移动端优先保留品牌与首页回路。
- Button：主按钮使用 Primary 实色；次按钮使用文字边框；悬停上移 3px。
- Card：16px 圆角、细边框、最小 185px 高，用于项目与内容概览。
- Post row：日期、文章主题、阅读动作三列，移动端收叠为单列。

## 5. Layout Principles

- 内容宽度最大 1160px，左右留白最小 20px。
- 首页顺序：Hero、关于、技能、项目、博客、联系。
- 三栏网格在 720px 以下切为单列；Hero 同步由双栏切为纵向。

## 6. Depth & Elevation

基底保持平面，卡片依靠低对比边框与 surface 分层；极简作品集主题的主视觉允许用色彩、形状或材质制造一处高注意力焦点，不叠加无意义阴影。

## 7. Do's and Don'ts

- Do：让主色只服务关键操作，保持所有正文对比度充足。
- Do：沿用 4px 基准的间距节奏。
- Don't：在同一区域堆叠多个高饱和色或多个主 CTA。
- Don't：用装饰性字体承载大段正文。

## 8. Responsive Behavior

720px 以下隐藏长导航、将网格和 Hero 切为单列、缩小章节留白；所有链接和按钮保持可触达的间距。

## 9. Implementation Guide

模板使用 Tailwind CSS v4 的 CSS-first 约定。`style.css` 中以语义组件层承载 `@apply` 形式（`.btn`、`.card`、`.section`），生成后的静态 CSS 同时保留这些设计 token，故无需 JavaScript 或框架运行时即可预览。
