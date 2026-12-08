# Bender

来源：明日方舟官网（https://ak.hypergryph.com/）自托管的 woff2 原文件（web.hycdn.cn，Next.js 静态资源）。
scripts/fetch-fonts.py 为两个字重补上 gasp 表（version 1，全字号 0x000F），改善 Windows Chrome 小字号的抗锯齿效果。
脚本清理了官网子集 GPOS 中悬空的字形引用，保留有效字偶距，并用 10 个复合字形合成 GSUB tnum。等宽数字复用原始轮廓，每个数字的进宽等于原数字 0。处理后 woff2 体积缩小约 44%。
注意：官网发布的是 ASCII 子集（各 101 字形），非 ASCII 字符由 tokens.css 字体链后段接住。

| 文件 | 字重 | 抓取地址 |
|---|---|---|
| Bender-Regular.woff2 | 400 | https://web.hycdn.cn/arknights/official/_next/static/media/Bender-Regular.6950ba72.woff2 |
| Bender-Bold.woff2 | 700 | https://web.hycdn.cn/arknights/official/_next/static/media/Bender-Bold.b4c7998a.woff2 |
