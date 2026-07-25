# Scroll King 需求文档

## 1. Overview

一张完全由 CSS 绘制的扑克牌随页面滚动在 3D 空间完成 360° 翻转：单指上滑推进，
到达终点即完成一轮“王者归位”结算。

## 2. Visual Design

保留原作酒红径向背景、白色圆角纸牌、蓝红黄纯 CSS 国王、牌背纹样、动态高光与
地面阴影。产品层只增加标题、细进度线、Google Material 幽灵手指和终点结算。
目标为 390×844 与 320×568；详见 `doc/visual.md`。

## 3. Game Mechanics

- 原作滚动空间：`body` 高度 300vh，`scroll()` timeline 映射 0–100%。
- 牌体：64.5rem × 96rem，完整 360° 复合轴旋转。
- 阴影：随四分之一周期改变旋转、skew 与透明度。
- 引导：加载 0.8 秒后用 1.35 秒真实改变 scrollY 到 18% 再回到 0。
- 结算：滚动进度达到 98% 显示 1.4 秒“THE KING RETURNS”，离开终点后可重玩。

## 4. Controls

- Touch：单指垂直滑动使用浏览器原生滚动。
- Mouse / Trackpad：滚轮和触控板滚动。
- Keyboard：PageDown / PageUp / Home / End 使用浏览器原生行为。
- 用户首次 wheel、touchstart、pointerdown 或 keydown 立即取消幽灵演示。

## 5. Win / Lose Conditions

无失败条件。首次到达 98% 形成一轮闭环；用户向下回退至 90% 以下后，下一次再
到达终点可重新结算。

## 6. Sound Effects

首版无声。浏览器原生滚动带来的连续牌体旋转、光照翻转、影子变化与终点结算提供
完整反馈，避免在信息流里为纯 CSS 体验自动播放音频。
