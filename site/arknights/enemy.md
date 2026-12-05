---
title: 敌人 Enemy
component: enemy
---

敌人卡片常用于关卡页面的敌人列表。卡片左侧是 64px 的深底圆形头像，右侧从上到下依次排布敌人级别与编号、敌人名称以及威胁度菱形。精英敌人会在卡片左侧附带橙色强调条，领袖（BOSS）则附带红色强调条，色条与 1px 边框采用直角拼接（见[方舟装饰元素 · 色条与细框](/foundations/decoration#色条与细框)）。

## 敌人级别与威胁度

`variant` 对应游戏数据中的 `enemyLevel`，支持 `normal`、`elite` 和 `boss` 三种取值。无论是否为普通敌人，组件都会在编号前显式印出级别标识（`NORMAL` / `ELITE` / `BOSS`），不只依赖左侧色条传递信息，确保色弱读者与屏幕阅读器也能准确辨识敌人等级。

`level` 用来控制威胁度点亮的菱形数量，总枚数由 `levelMax` 指定，默认为 4 枚（遵循系统中的[源石菱形母题](/foundations/principles#菱形-源石母题)）。头像地址通过 `src` 传入，游戏原始方图会自动裁切为圆形；未传 `src` 时会渲染深色空圆占位。

@demo Enemy/Ranks

## 可访问性

- 头像图片固定设置为空 `alt=""`，因为敌人名称紧邻头像显示，屏幕阅读器无需重复朗读。
- 威胁度菱形行带有 `role="img"` 与中文标签（例如「威胁度 2 / 4」），避免读屏器把一组空的 `<i>` 节点当作无意义元素跳过。

## Vue API

<PropsTable of="AkEnemy" />

## CSS 实现

纯 HTML 或模板中，最外层容器为 `.ak-enemy`，精英和领袖敌人分别追加 `.ak-enemy--elite` 或 `.ak-enemy--boss`。左侧放置 `.ak-enemy__img`（可用 `<img>` 或占位 `<div>`），右侧容器内依次放置编号行 `.ak-enemy__code`、名称 `.ak-enemy__name` 与威胁度容器 `.ak-enemy__level`；威胁度容器内用若干 `<i>` 表示菱形，点亮的菱形加上 `.on` 类。

<CssClasses :files="['arknights/enemy.css']" />
