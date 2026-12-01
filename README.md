# 特诺奇蒂特兰 · Tenochtitlan

Fate 英灵首屏（特诺奇蒂特兰 / Pretender）＋ 历史上的阿兹特克首都长文介绍，单页静态站。

- 线上地址：<https://sichil.github.io/tenochititlan/>
- 发布方式：GitHub Pages，`main` 分支根目录
- 技术栈：纯 HTML / CSS / 原生 JS，无构建、无依赖

## 本地预览

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

## 页面结构

| 区块 | 内容 |
|---|---|
| `#hero` | Pretender 徽标、五星、标题、真名解放（点击换立绘）、引言、英灵档案格、右侧立绘卡 |
| `#transition` | 薄雾宽幅图 + 「了解历史上的特诺奇蒂特兰」按钮 |
| `#history` | 六节史实：简介 / 历史背景 / 城市布局 / 文化与社会 / 西班牙征服与衰落 / 遗产与影响 |
| `#forms` | 灵基一览：三张立绘缩略图 |

## 图片

全部放在 `assets/images/`，规格与命名见该目录下的 `README.md`。换图只改 `styles.css` 顶部三个变量：

```css
:root{
  --img-hero: url("assets/images/servant-tenochtitlan.webp");   /* 首屏氛围层（模糊做环境色） */
  --img-transition: url("assets/images/transition-cta.webp");   /* 过渡带背景 */
  --img-history: url("assets/images/history-texture.webp");     /* 历史长文背景 */
}
```

立绘卡与灵基一览的图片写在 `index.html` 里，替换 `src` 即可。

## 交互

- 「真名解放」：桌面悬停浮出真名；点击切换 `body.is-revealed`，立绘换成第二灵基。
- 顶栏滚过首屏后加底色；卡片进入视口淡入；锚点平滑滚动；`prefers-reduced-motion` 下全部关闭。

首屏为《Fate/Grand Order》二创演绎，与 TYPE-MOON / Lasengle 官方无关；插画版权归原作者。非商业个人页面。
