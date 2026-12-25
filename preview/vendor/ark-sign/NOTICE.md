# 签名生成样例数据

`data.js` 是两个**虚构**的游戏角色，不含任何真实玩家的数据，由 `node scripts/build-ark-sign-data.ts` 生成。

- 干员名称，以及技能、模组、时装的编号取自 `torappu.prts.wiki` 的游戏数据表，版权归鹰角网络所有，不在本仓库 MIT 许可范围内；持有与练度是固定种子的伪随机数。
- 字段名与层级照森空岛接口（prts-widgets 的 `src/widgets/ArkSign/types.ts`），只留签名生成用得到的那些。
- 只给整页样例 `preview/ark-sign.html` 用；头像、半身像、技能与模组图标不入库，页面运行时从 `torappu.prts.wiki` 取。
