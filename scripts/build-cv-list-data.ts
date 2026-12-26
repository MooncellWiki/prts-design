/**
 * 配音一览的数据快照 preview/vendor/cv-list/data.js，给整页样例 preview/cv-list.html 用。
 *
 *   node scripts/build-cv-list-data.ts
 *
 * 数据来源同 prts-widgets 的 src/widgets/CVList/data.ts，三处都是公开接口：
 *   charword_table  每份语音在每种语言下由谁配（voiceLangDict），语言的名称与分组（voiceLangTypeDict / voiceLangGroupTypeDict）
 *   skin_table      单独有语音的时装：voiceId → 头像、干员、时装名
 *   chara（Cargo）  charId → 页面名、星级（rarity 从 0 起）
 * 整理时和现网不同的几处，实现时照做，理由见文档站 /patterns/cv-list#数据整理：
 *   1. 一份语音对应多套时装时取第一套（现网取最后一套，泥岩的头像因此成了「黑曜石」）；
 *   2. 语音编号本身就是干员的，直接认这名干员（现网一律查 skin_table，「暮落」因此链到了集成战略那一页）；阿米娅升变后的时装按 tmplId 认；
 *   3. 「A & B」拆成两位，不间断空格换成普通空格，兼容字形换成正常的字（「李明嬉」的李是 U+F9E1），「-」留空，由页面写成「未注明」；
 *   4. 取不到页面的语音不收（目前只有 ac_s_closur：没有页面也没有头像）。
 * 头像不入库：页面运行时从 torappu.prts.wiki 取。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const OUT = join(resolve(import.meta.dirname, '..'), 'preview/vendor/cv-list');
const json = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
};
const table = (name: string) => json(`https://torappu.prts.wiki/gamedata/latest/excel/${name}.json`);

type Words = {
  voiceLangDict: Record<string, { dict: Record<string, { voiceLangType: string; cvName: string[] }> }>;
  voiceLangTypeDict: Record<string, { name: string }>;
  voiceLangGroupTypeDict: Record<string, { name: string; members: string[] }>;
  displayGroupTypeList: string[];
};
type Skin = { skinId: string; charId: string; tmplId: string | null; avatarId: string; voiceId: string | null; displaySkin: { skinName: string | null } };
type Skins = { charSkins: Record<string, Skin>; buildinPatchMap: Record<string, Record<string, string>> };
type Row = { charId: string; pageName: string; rarity: string };

const [words, skins, cargo] = await Promise.all([
  table('charword_table') as Promise<Words>,
  table('skin_table') as Promise<Skins>,
  json(`https://prts.wiki/api.php?${new URLSearchParams({ action: 'cargoquery', format: 'json', tables: 'chara', limit: '500', fields: 'charId, _pageName=pageName, rarity' })}`),
]);
const rows = (cargo.cargoquery as { title: Row }[]).map(r => r.title);
if (rows.length < 300 || rows.length >= 500) throw new Error(`chara 表取到 ${rows.length} 行：太少说明接口变了，满 500 说明被截断，要分页取`);
const pages = new Map(rows.filter(r => r.charId && r.pageName).map(r => [r.charId, r]));

/** 一份语音 → 干员与头像 */
type Op = { id: string; name: string; rarity: number; avatar: string; skin?: string };
function toOp(voiceId: string): Op | undefined {
  const own = pages.has(voiceId);   // 干员本来的语音，voiceId 就是 charId；只有时装、精英二另有的语音才去 skin_table 找
  const special = own ? undefined : Object.values(skins.charSkins).find(s => s.voiceId === voiceId);
  const id = special ? special.tmplId || special.charId : voiceId;
  const page = pages.get(id);
  if (!page) return undefined;
  const patch = Object.values(skins.buildinPatchMap).find(m => m[id])?.[id];
  const avatar = special ? special.avatarId : patch ? skins.charSkins[patch].avatarId : id;
  return { id, name: page.pageName, rarity: Number(page.rarity) + 1, avatar, ...(special && { skin: special.displaySkin.skinName ? `时装「${special.displaySkin.skinName}」` : '精英二' }) };
}

const ops: Record<string, Op> = {}, skipped: string[] = [];
const cvs: Record<string, Record<string, string[]>> = {};
for (const [voiceId, { dict }] of Object.entries(words.voiceLangDict)) {
  const op = toOp(voiceId);
  if (!op) { skipped.push(voiceId); continue; }
  ops[voiceId] = op;
  for (const { voiceLangType, cvName } of Object.values(dict)) {
    const names = cvName.flatMap(n => n.split(' & ')).map(n => n.normalize('NFC').replace(/\s+/g, ' ').trim()).map(n => (n === '-' ? '' : n));
    for (const name of new Set(names)) ((cvs[voiceLangType] ??= {})[name] ??= []).push(voiceId);
  }
}

/* 分组照游戏：普通话 / 日文 / 英文 / 韩文各一组，方言和其余外语合成「个性化」，联动殿后（游戏的语音设置里没有这一组） */
const groups = [...words.displayGroupTypeList, 'LINKAGE'].map(key => ({
  key,
  langs: words.voiceLangGroupTypeDict[key].members.filter(l => cvs[l]).map(l => ({ key: l, name: words.voiceLangTypeDict[l].name, cvs: cvs[l] })),
}));
const lost = Object.keys(cvs).filter(l => !groups.some(g => g.langs.some(x => x.key === l)));
if (lost.length) throw new Error(`有语言没归进任何一组：${lost}`);

const date = new Date().toISOString().slice(0, 10);
const data = `/* 配音一览数据快照（${date} 由 scripts/build-cv-list-data.ts 生成）。说明见同目录 NOTICE.md。 */\nwindow.PRTS_CV_LIST = ${JSON.stringify({ date, ops, groups })};\n`;
await mkdir(OUT, { recursive: true });
await writeFile(join(OUT, 'data.js'), data);
await writeFile(join(OUT, 'NOTICE.md'), `# 配音一览数据快照

\`data.js\` 收了 ${Object.keys(ops).length} 份语音、${Object.keys(cvs).length} 种语言的配音，${date} 由 \`node scripts/build-cv-list-data.ts\` 生成。

- 配音与时装取自 \`torappu.prts.wiki\` 的游戏数据表（\`charword_table\`、\`skin_table\`），版权归鹰角网络所有；干员页面名与星级取自 prts.wiki 的 Cargo 表 \`chara\`，按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 使用。不在本仓库 MIT 许可范围内。
- 只给整页样例 \`preview/cv-list.html\` 用；干员头像不入库，页面运行时从 \`torappu.prts.wiki\` 取。
`);
console.log(`data.js ${(Buffer.byteLength(data) / 1024).toFixed(0)} KB · ${Object.keys(ops).length} 份语音 · 跳过 ${skipped}`);
for (const g of groups) console.log(g.key, g.langs.map(l => `${l.name} ${Object.keys(l.cvs).length}`).join(' / '));
