/**
 * 造一份「森空岛玩家数据」样例 preview/vendor/ark-sign/data.js，给整页样例 preview/ark-sign.html 用。
 *
 *   node scripts/build-ark-sign-data.ts
 *
 * 账号是虚构的，不含任何真实玩家的数据：干员、技能、模组、时装的编号取自 torappu.prts.wiki 的游戏数据表，
 * 持有与练度由固定种子的伪随机数生成（同一版数据表重跑，结果不变）。
 * 字段名与层级照 prts-widgets 的 src/widgets/ArkSign/types.ts（PlayerBindingResp / PlayerInfoResp），只留签名生成用得到的那些。
 * 头像、半身像、技能与模组图标不入库：页面运行时从 torappu.prts.wiki 取。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const OUT = join(resolve(import.meta.dirname, '..'), 'preview/vendor/ark-sign');
const table = async (name: string) => {
  const res = await fetch(`https://torappu.prts.wiki/gamedata/latest/excel/${name}.json`);
  if (!res.ok) throw new Error(`${name} → HTTP ${res.status}`);
  return res.json();
};

type Character = { name: string; rarity: string; profession: string; isNotObtainable: boolean; phases: { maxLevel: number }[]; skills: { skillId: string | null }[] };
type Equip = { uniEquipId: string; charId: string; typeIcon: string; type: string };
type Skin = { charId: string };

const [characters, { equipDict }, { charSkins }] = await Promise.all([table('character_table'), table('uniequip_table'), table('skin_table')]) as
  [Record<string, Character>, { equipDict: Record<string, Equip> }, { charSkins: Record<string, Skin> }];

/** mulberry32 */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 页面一打开就选好的六位：练度写死，免得换一版数据表横幅就变样 */
const PICKED: Record<string, { skin: string; level: number; potential: number; skill: number; mastery: number; equip?: string }> = {
  char_1028_texas2: { skin: 'char_1028_texas2#2', level: 90, potential: 5, skill: 2, mastery: 3, equip: 'uniequip_002_texas2' },
  char_4133_logos: { skin: 'char_4133_logos#2', level: 90, potential: 0, skill: 2, mastery: 3, equip: 'uniequip_002_logos' },
  char_1035_wisdel: { skin: 'char_1035_wisdel#2', level: 90, potential: 1, skill: 2, mastery: 3, equip: 'uniequip_002_wisdel' },
  char_4064_mlynar: { skin: 'char_4064_mlynar@epoque#28', level: 80, potential: 2, skill: 2, mastery: 3, equip: 'uniequip_002_mlynar' },
  char_003_kalts: { skin: 'char_003_kalts@boc#6', level: 70, potential: 0, skill: 2, mastery: 1 },
  char_151_myrtle: { skin: 'char_151_myrtle#2', level: 60, potential: 5, skill: 0, mastery: 0 },
};

function player(seed: number, own: number[], status: object) {
  const rnd = random(seed), int = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const chars: object[] = [], charInfoMap: Record<string, object> = {}, equipmentInfoMap: Record<string, object> = {};
  for (const [charId, c] of Object.entries(characters)) {
    if (!charId.startsWith('char_') || c.isNotObtainable) continue;
    const rarity = Number(c.rarity.slice(-1)) - 1, pick = PICKED[charId], roll = rnd();
    if (!pick && roll > own[rarity]) continue;
    const top = c.phases.length - 1;
    const evolvePhase = pick ? 2 : Math.min(top, rarity >= 4 ? (rnd() < .62 ? 2 : int(0, 1)) : int(0, 2));
    const skills = c.skills.filter(s => s.skillId).map((s, i) => ({ id: s.skillId!, specializeLevel: pick ? (i === pick.skill ? pick.mastery : 0) : evolvePhase === 2 && rarity >= 3 && rnd() < .3 ? int(1, 3) : 0 }));
    const skins = Object.keys(charSkins).filter(id => charSkins[id].charId === charId && id.startsWith(charId));
    const base = `${charId}#${evolvePhase === 2 && skins.includes(`${charId}#2`) ? 2 : 1}`;
    const equips = Object.values(equipDict).filter(e => e.charId === charId);
    const advanced = equips.filter(e => e.type === 'ADVANCED');
    const equip = evolvePhase < 2 || !equips.length ? undefined : pick ? equips.find(e => e.uniEquipId === pick.equip) : advanced.length && rnd() < .4 ? advanced[int(0, advanced.length - 1)] : equips.find(e => e.type === 'INITIAL');
    chars.push({
      charId,
      skinId: pick?.skin ?? base,
      level: pick?.level ?? (evolvePhase === top && rnd() < .35 ? c.phases[evolvePhase].maxLevel : int(1, c.phases[evolvePhase].maxLevel)),
      evolvePhase,
      potentialRank: pick?.potential ?? (rarity <= 3 ? int(2, 5) : rnd() < .55 ? 0 : int(1, 5)),
      mainSkillLvl: pick || evolvePhase === 2 ? 7 : int(1, evolvePhase ? 7 : 4),
      skills,
      favorPercent: pick ? 200 : Math.min(200, int(0, 260)),
      defaultSkillId: skills[pick?.skill ?? int(0, Math.max(0, skills.length - 1))]?.id ?? '',
      gainTime: 1588291200 + int(0, 2400) * 86400,   // 2020-05-01 起
      defaultEquipId: equip?.uniEquipId ?? '',
    });
    charInfoMap[charId] = { name: c.name, rarity, profession: c.profession };
    if (equip) equipmentInfoMap[equip.uniEquipId] = { typeIcon: equip.typeIcon };
  }
  return { status, chars, charInfoMap, equipmentInfoMap };
}

const data = {
  bindingList: [
    { uid: '1', isOfficial: true, nickName: '博士#0001', channelName: '官服', channelMasterId: '1' },
    { uid: '2', isOfficial: false, nickName: '备用博士#0002', channelName: 'bilibili服', channelMasterId: '2' },
  ],
  players: {
    1: player(20261225, [1, 1, 1, .95, .8, .42], { name: '博士#0001', level: 120, avatar: { type: 'ICON', id: 'avatar_def_01' } }),
    2: player(42, [1, .8, .8, .5, .2, .08], { name: '备用博士#0002', level: 68, avatar: { type: 'ICON', id: 'avatar_def_08' } }),
  },
  picked: Object.keys(PICKED),
};

await mkdir(OUT, { recursive: true });
await writeFile(join(OUT, 'data.js'), `/* 签名生成样例数据：虚构账号，由 scripts/build-ark-sign-data.ts 生成，说明见同目录 NOTICE.md。 */\nwindow.PRTS_ARK_SIGN = ${JSON.stringify(data)};\n`);
await writeFile(join(OUT, 'NOTICE.md'), `# 签名生成样例数据

\`data.js\` 是两个**虚构**的游戏角色，不含任何真实玩家的数据，由 \`node scripts/build-ark-sign-data.ts\` 生成。

- 干员名称，以及技能、模组、时装的编号取自 \`torappu.prts.wiki\` 的游戏数据表，版权归鹰角网络所有，不在本仓库 MIT 许可范围内；持有与练度是固定种子的伪随机数。
- 字段名与层级照森空岛接口（prts-widgets 的 \`src/widgets/ArkSign/types.ts\`），只留签名生成用得到的那些。
- 只给整页样例 \`preview/ark-sign.html\` 用；头像、半身像、技能与模组图标不入库，页面运行时从 \`torappu.prts.wiki\` 取。
`);
for (const [uid, p] of Object.entries(data.players)) console.log(uid, p.chars.length, '名干员');
