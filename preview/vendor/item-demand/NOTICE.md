# 道具干员需求数据快照

`data.js` 收了三件道具的干员需求：晶体电路（193 名干员）、技巧概要·卷3（424 名）、全新装置（169 名）。

- `demand` 是 `https://torappu.prts.wiki/api/v1/item/<道具名>/demand` 的原样返回，2026-12-24 抓取，也是 prts-widgets 的 `ItemDemand` 线上用的接口。
- 道具的用途、描述、获取途径摘自同仓库的 `preview/vendor/itemlist/data.js`，来自 prts.wiki，按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 使用；游戏数据版权归鹰角网络所有。不在本仓库 MIT 许可范围内。
- 只给整页样例 `preview/item-demand.html` 用；干员头像不入库，页面运行时从 `torappu.prts.wiki` 取。
