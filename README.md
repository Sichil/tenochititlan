# 特诺奇蒂特兰 · Tenochtitlan

Fate 首屏（特诺奇蒂特兰 / Pretender）＋ 历史上的阿兹特克首都长文介绍，单页静态站。

- 线上地址：<https://sichil.github.io/tenochititlan/>
- 发布方式：GitHub Pages，`main` 分支根目录
- 技术栈：纯 HTML / CSS / 原生 JS，无构建、无依赖

## 本地预览

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

## 换背景图（只改 3 个变量）

把图片放进 `assets/images/`，然后编辑 `styles.css` 顶部：

```css
:root{
  --img-hero: url("assets/images/hero-tenochtitlan.webp");
  --img-transition: url("assets/images/transition-cta.webp");
  --img-history: url("assets/images/history-texture.webp");
}
```

未设置时页面使用 CSS 渐变 + SVG 阶梯纹占位，不会出现破图。

图片规格见 `assets/images/README.md`。

## 结构

- `#hero` — 首屏：Pretender 徽标、五星、标题、真名解放、英灵档案
- `#transition` — 过渡带：「了解历史上的特诺奇蒂特兰」按钮
- `#history` — 六节史实：简介 / 历史背景 / 城市布局 / 文化与社会 / 西班牙征服与衰落 / 遗产与影响

首屏为《Fate/Grand Order》二创演绎，与 TYPE-MOON / Lasengle 官方无关，非商业个人页面。
