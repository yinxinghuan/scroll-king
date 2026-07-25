# Scroll King 技术文档

## 1. 技术栈

- Vite 6 + 原生 ES Modules
- 纯 HTML custom elements + CSS 3D transforms + CSS scroll-driven animation
- 无 Canvas、WebGL、图片或运行时第三方依赖

## 2. 目录结构

- `src/upstream.css`：从固定 CodePen 快照机械提取的 861 行原作 CSS。
- `src/upstream-markup.js`：原作两叠牌体 custom-element markup。
- `scripts/extract-source.mjs`：可重复的源码提取器。
- `src/main.js`：注入原作、真实滚动引导、进度和终点闭环。
- `src/style.css` / `index.html`：产品标题、幽灵手指、进度与结算。
- `upstream/` / `public/THIRD_PARTY_NOTICES.txt`：来源、哈希和作者署名。

## 3. 核心模块

原作通过 `body:300vh` 和 `animation-timeline:scroll()` 将页面滚动映射到牌体、正反面
高光和阴影动画。产品 JS 不重写牌体动画，只读取 `scrollY / maxScroll` 更新 1px
进度线和终点状态。首次引导用 RAF 将真实 `scrollY` 推到 18% 再回零，因此原作牌体
会同步翻转；任何用户输入立即取消。达到 98% 触发结算，回退至 90% 解锁下一轮。

## 4. 扩展点

- 改扑克牌美术与 3D：`src/upstream.css` 或重新固定快照后运行 extractor。
- 改滚动长度：原作 CSS 的 `body height`。
- 改引导幅度/时长和结算阈值：`src/main.js`。
- 改标题、进度和结算排版：`src/style.css`。
- 加声音：在首次用户 scroll 和 98% 结算分支接入用户手势解锁的 Web Audio。
