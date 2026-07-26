# Scroll King 技术文档

## 1. 技术栈

- Vite 6 + 原生 ES Modules
- 纯 HTML custom elements + CSS 3D transforms + CSS scroll-driven animation
- 无 Canvas、WebGL、图片或运行时第三方依赖

## 2. 目录结构

- `src/upstream.css`：从固定 CodePen 快照机械提取的 861 行原作 CSS。
- `src/upstream-markup.js`：原作两叠牌体 custom-element markup。
- `scripts/extract-source.mjs`：可重复的源码提取器。
- `src/main.js`：注入原作、内部滚动引导、进度和终点闭环。
- `src/style.css` / `index.html`：产品标题、幽灵手指、进度与结算。
- `upstream/` / `public/THIRD_PARTY_NOTICES.txt`：来源、哈希和作者署名。

## 3. 核心模块

根页面固定为 `100%` 高并禁止滚动。`#scrollSurface` 是覆盖视口的透明原生滚动层，
内部轨道高 300dvh；CSS 命名 timeline `--sk-flip` 将该层的进度映射到牌体、正反面
高光和阴影动画。产品 JS 读取 `scrollTop / maxScroll` 更新 1px 进度线、ARIA 数值和
终点状态。首次引导用 RAF 将滚动层推到 18% 再回零，因此牌体同步翻转；任何用户输入
立即取消。达到 98% 触发结算，回退至 90% 解锁下一轮。

牌体 rem 基准为 `min(0.7vh, (100vw - 24px) / 96)`，旋转至横向时也不会超出窄屏；
`start` 与 `scroll` 两层使用同一网格中心和上下安全留白，避免双牌层错位。
牌的 `front`、`back` 及正面所有纯 CSS 子图形统一启用标准与 `-webkit-` 前缀的
`backface-visibility:hidden`；3D 场景同时声明两套 `transform-style` 与 `perspective`，
防止 iOS WebKit 在斜向翻转时把正面国王错误绘制到蓝色牌背上。

## 4. 扩展点

- 改扑克牌美术与 3D：`src/upstream.css` 或重新固定快照后运行 extractor。
- 改滚动长度：`src/style.css` 的 `.sk-scroll-track` 高度。
- 改引导幅度/时长和结算阈值：`src/main.js`。
- 改标题、进度和结算排版：`src/style.css`。
- 加声音：在首次用户 scroll 和 98% 结算分支接入用户手势解锁的 Web Audio。
