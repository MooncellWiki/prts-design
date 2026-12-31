/**
 * 跨宿主：同一份组件 HTML（对照页 preview/gallery.html）在 Arknights 皮肤 / Vector 2022 / 站外三种页面上的计算样式必须一样。
 * 每个用例 = 一个宿主 × 主题，和同主题的 akds 宿主比：每个 [data-gallery] 块里的元素（含伪元素）逐属性相同，否则列出不同的元素 / 属性。
 * 交互态另比一轮：块里的链接 / 控件用 CDP 强制 :hover / :focus-visible / :visited，拍元素 + 子树的计算样式（路径带 [hover] 等前缀；不含伪元素）。
 * vector 宿主用仓库里的 Vector 2022 样式夹具 preview/vendor/vector/（scripts/fetch-vector-css.ts 从现网抓来入库；测试本身不出网，见 support/test.ts）。
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Browser } from '@playwright/test';
import { openPage, props, settle, snapshot, stateRows, styleAt, SLOTS, type Row, type Snap } from './support/computed.ts';
import { test, expect } from './support/test.ts';

const VENDOR = resolve(import.meta.dirname, '../preview/vendor');
const HOSTS = ['akds', 'vector', 'vector-legacy', 'minerva', 'bare'] as const;
type HostName = (typeof HOSTS)[number];
const FIXTURES: Partial<Record<HostName, string[]>> = {
  vector: ['vector/vector.css', 'vector/site.css'],
  'vector-legacy': ['vector-legacy/vector.css', 'vector-legacy/site.css'],
  minerva: ['minerva/minerva.css', 'minerva/mobile-init.css', 'minerva/site.css'],
};
const STATES = ['hover', 'focus-visible', 'visited'];
const INTERACTIVE = '[data-gallery] :is(a[href], button, input, select, textarea, [tabindex])';

/**
 * 允许的差异（逐条注明原因）。只有这些——字体不在白名单里：font-family 的计算值是声明的字体列表，各宿主应当完全一样，不一样就是真泄漏。
 *   hosts：哪些宿主上允许；el：元素条件（标签 / 类名，不写 = 任何元素）；props：属性
 */
const OTHER_HOSTS: HostName[] = ['vector', 'vector-legacy', 'minerva', 'bare'];
const ALLOW: { hosts: HostName[]; el?: (tag: string, cls: string[]) => boolean; props: string[]; why: string }[] = [
  {
    hosts: OTHER_HOSTS, el: (_, c) => c.includes('ak-item--bare'), props: ['background-image'],
    why: '游戏素材（道具稀有度底框）只随皮肤走（base/skin-assets.css）：别的皮肤只加载 skins.akds.components、站外只有 standalone.css，没有底框（var() 回退 none）',
  },
  {
    hosts: OTHER_HOSTS, el: t => /^h[1-6]$/.test(t), props: ['scroll-margin-top', 'scroll-margin-block-start'],
    why: 'Arknights 皮肤正文标题给固定页眉让出的锚点偏移（base/typography.css），只在皮肤页面上有意义，不影响渲染',
  },
  {
    hosts: OTHER_HOSTS, el: (t, c) => t === 'a' && c.includes('ak-btn'), props: ['text-underline-offset', 'text-decoration-thickness'],
    why: '链接形态的 .ak-btn 不标 ak-not-prose，Arknights 皮肤正文的 a:hover（base/typography.css）给了下划线偏移 / 粗细；.ak-btn:hover 没有下划线，看不见',
  },
  {
    hosts: ['minerva'], props: ['text-size-adjust', '-webkit-tap-highlight-color'],
    why: 'Minerva 在 html / body 上声明移动端触控提示（-webkit-text-size-adjust: none、-webkit-tap-highlight-color），属宿主页面级触控行为，不影响布局与外观',
  },
];

type HostSnap = Snap & { sections: string[]; skipped: string[] };

interface CaptureOpts {
  viewport?: { width: number; height: number };
  width?: number;
  mfsize?: string;
  withStates?: boolean;
}

async function capture(browser: Browser, baseURL: string | undefined, host: HostName, theme: string, opts: CaptureOpts = {}): Promise<HostSnap> {
  const page = await openPage(browser, baseURL, opts.viewport ? { viewport: opts.viewport } : {});
  try {
    const params = new URLSearchParams({ host, theme, demo: '0' });
    if (opts.width) params.set('w', String(opts.width));
    if (opts.mfsize) params.set('mfsize', opts.mfsize);
    await page.goto(`/preview/gallery.html?${params}`, { waitUntil: 'networkidle' });
    await settle(page);
    const snap = await snapshot(page, true);
    const sections = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-gallery]')].map(s => s.dataset.gallery!));
    const skipped = opts.withStates === false ? [] : await stateRows(page, snap, INTERACTIVE, STATES);
    return { ...snap, sections, skipped };
  } finally {
    await page.context().close();
  }
}

/** 与 akds 比：返回 块 → 问题行，以及各条白名单放过的次数 */
function compare(base: HostSnap, other: HostSnap, host: HostName) {
  // 只看 [data-gallery] 块里的元素：路径里第一个 section:k 就是第 k 块（块都是 #gallery-root 下的兄弟）
  const inGallery = (s: HostSnap) => new Map(s.rows.filter(r => /(^|>)section:\d+/.test(r[0])).map(r => [r[0], r] as [string, Row]));
  const sectionOf = (p: string) => base.sections[Number(p.match(/(?:^|>)section:(\d+)/)![1]) - 1];
  const A = inGallery(base), B = inGallery(other);
  const out = new Map<string, string[]>();   // 块 → 问题
  const allowed = ALLOW.map(() => 0);
  const add = (p: string, line: string) => { const sec = sectionOf(p); (out.get(sec) ?? out.set(sec, []).get(sec)!).push(line); };
  for (const p of A.keys()) if (!B.has(p)) add(p, `  元素只在 akds：${p}`);
  for (const [p, ra] of A) {
    const rb = B.get(p);
    if (!rb) continue;
    const cls = (ra[4] ?? '').trim().split(/\s+/).filter(Boolean);
    const tagName = p.split('>').pop()!.replace(/[#:].*$/, '');
    for (const [slot, tag] of SLOTS) {
      const sa = styleAt(base, ra, slot), sb = styleAt(other, rb, slot);
      if (sa === sb) continue;
      const short = `${p.replace(/^(\[[\w-]+\] )?.*?(section:\d+)/, '$1$2')}${tag}${cls.length ? `  .${cls.join('.')}` : ''}`;
      if (sa === undefined || sb === undefined) { add(p, `  ${short}\n      （伪元素只在 ${sa === undefined ? host : 'akds'}）`); continue; }
      const pa = props(sa), pb = props(sb);
      const d = [...new Set([...pa.keys(), ...pb.keys()])].filter(k => pa.get(k) !== pb.get(k)).filter(k => {
        const i = ALLOW.findIndex(w => w.hosts.includes(host) && w.props.includes(k) && (!w.el || (!tag && w.el(tagName, cls))));
        if (i >= 0) allowed[i]++;
        return i < 0;
      });
      if (d.length) add(p, `  ${short}\n      ${d.map(k => `${k}: ${pa.get(k) ?? '∅'} → ${pb.get(k) ?? '∅'}`).join('\n      ')}`);
    }
  }
  return { out, allowed };
}

/** 按块列出；perSection 限每块行数（失败消息里只列前几条，完整的进附件） */
const report = (out: Map<string, string[]>, perSection = Infinity) => [...out].map(([sec, lines]) =>
  [` [${sec}]`, ...lines.slice(0, perSection), ...(lines.length > perSection ? [`  …共 ${lines.length} 处`] : [])].join('\n')).join('\n');

// 一个用例开两个页面、逐个元素强制交互态拍计算样式：CI 的 2 核机器上要 20–30s，重试开了 trace 更慢，默认的 30s 不够
test.describe.configure({ mode: 'parallel', timeout: 120_000 });

function assertFixtures(host: HostName) {
  for (const f of FIXTURES[host] ?? []) {
    expect(existsSync(`${VENDOR}/${f}`), `${host} 样式夹具缺 ${f}（preview/vendor/ 入库的；本地可用 node scripts/fetch-vector-css.ts 重抓）`).toBe(true);
  }
}

for (const theme of ['dark', 'light']) {
  for (const host of HOSTS.filter(h => h !== 'akds')) {
    test(`${host}@${theme} 与 akds 一致`, async ({ browser, baseURL }, testInfo) => {
      // 夹具缺了不能跳过：对照页找不到夹具时宿主等于站外，比对会悄悄通过
      assertFixtures(host);
      const [base, other] = await Promise.all([capture(browser, baseURL, 'akds', theme), capture(browser, baseURL, host, theme)]);
      for (const [h, s] of [['akds', base], [host, other]] as const) {
        const states = s.rows.filter(r => r[0].startsWith('[')).length;
        testInfo.annotations.push({ type: h, description: `${s.rows.length - states} 元素 / ${s.table.length} 种样式 / ${s.sections.length} 块；交互态 ${states} 行` });
      }
      for (const s of new Set([...base.skipped, ...other.skipped])) testInfo.annotations.push({ type: 'skipped-state', description: `这版 Chromium 不能强制 :${s}，交互态跳过` });
      const { out, allowed } = compare(base, other, host);
      ALLOW.forEach((w, i) => allowed[i] && testInfo.annotations.push({ type: 'allowed', description: `白名单放过 ${allowed[i]} 处 ${w.props.join(' / ')}：${w.why}` }));
      const count = [...out.values()].reduce((n, l) => n + l.length, 0);
      if (count) await testInfo.attach(`${host}@${theme}-diff.txt`, { body: report(out), contentType: 'text/plain' });
      expect(count, `${host}@${theme}：${count} 处与 akds 不同（完整列表见附件）\n${report(out, 15)}\n`).toBe(0);
    });
  }
}

// 窄屏（390px，<640px 断点）：触发 MediaWiki / Minerva 的表格 display:block、caption 与 MobileFrontend 段落字号偏好
for (const { host, mfsize, label } of [
  { host: 'vector' as const, label: 'vector@390px' },
  { host: 'vector-legacy' as const, label: 'vector-legacy@390px' },
  { host: 'minerva' as const, mfsize: 'regular', label: 'minerva(regular)@390px' },
  { host: 'minerva' as const, mfsize: 'large', label: 'minerva(large)@390px' },
]) {
  test(`${label} 与 akds@390px 一致`, async ({ browser, baseURL }, testInfo) => {
    assertFixtures(host);
    const opts: CaptureOpts = { viewport: { width: 390, height: 844 }, width: 358, mfsize, withStates: false };
    const [base, other] = await Promise.all([
      capture(browser, baseURL, 'akds', 'dark', { viewport: opts.viewport, width: opts.width, withStates: false }),
      capture(browser, baseURL, host, 'dark', opts),
    ]);
    const { out, allowed } = compare(base, other, host);
    ALLOW.forEach((w, i) => allowed[i] && testInfo.annotations.push({ type: 'allowed', description: `白名单放过 ${allowed[i]} 处 ${w.props.join(' / ')}：${w.why}` }));
    const count = [...out.values()].reduce((n, l) => n + l.length, 0);
    if (count) await testInfo.attach(`${label}-diff.txt`, { body: report(out), contentType: 'text/plain' });
    expect(count, `${label}：${count} 处与 akds 不同（完整列表见附件）\n${report(out, 15)}\n`).toBe(0);
  });
}

test('标签限定基础规则不压过单类修饰符（a.ak-btn / ul.ak-menu）', async ({ page }) => {
  await page.goto('/preview/home.html?theme=dark&demo=0', { waitUntil: 'networkidle' });
  const prefs = await page.evaluate(() => {
    const el = document.getElementById('ak-prefs-toggle')!;
    const cs = getComputedStyle(el);
    return {
      paddingLeft: cs.paddingLeft,
      paddingRight: cs.paddingRight,
      width: el.getBoundingClientRect().width,
    };
  });
  expect(prefs.paddingLeft, '#ak-prefs-toggle 不应吃默认水平内边距').toBe('0px');
  expect(prefs.paddingRight, '#ak-prefs-toggle 不应吃默认水平内边距').toBe('0px');
  expect(prefs.width, '#ak-prefs-toggle 外宽应为 38px（36 + 2×1px 边框）').toBe(38);

  // 页眉眼镜按钮（a.ak-btn.ak-btn--icon.ak-header__prefs）在 :visited / :visited:hover 下保持次要色与主色悬停
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
  const homeCdp = await page.context().newCDPSession(page);
  await homeCdp.send('DOM.enable');
  await homeCdp.send('CSS.enable');
  const { root: homeRoot } = await homeCdp.send('DOM.getDocument');
  const { nodeId: prefsNodeId } = await homeCdp.send('DOM.querySelector', {
    nodeId: homeRoot.nodeId,
    selector: '#ak-prefs-toggle',
  });
  const prefsColors = await page.evaluate(() => {
    const el = document.getElementById('ak-prefs-toggle')!;
    const probe = document.createElement('span');
    probe.style.color = 'var(--ak-theme-accent)';
    el.parentElement!.append(probe);
    const accent = getComputedStyle(probe).color;
    probe.remove();
    return { fg2: getComputedStyle(el).color, accent };
  });
  await homeCdp.send('CSS.forcePseudoState', { nodeId: prefsNodeId, forcedPseudoClasses: ['visited'] });
  const prefsVisited = Object.fromEntries((await homeCdp.send('CSS.getComputedStyleForNode', { nodeId: prefsNodeId })).computedStyle.map(p => [p.name, p.value]));
  expect(prefsVisited.color, '#ak-prefs-toggle:visited 保持未访问图标色').toBe(prefsColors.fg2);
  await homeCdp.send('CSS.forcePseudoState', { nodeId: prefsNodeId, forcedPseudoClasses: ['visited', 'hover'] });
  const prefsVisitedHover = Object.fromEntries((await homeCdp.send('CSS.getComputedStyleForNode', { nodeId: prefsNodeId })).computedStyle.map(p => [p.name, p.value]));
  expect(prefsVisitedHover.color, '#ak-prefs-toggle:visited:hover 变为活动主色').toBe(prefsColors.accent);

  await page.goto('/preview/gallery.html?host=akds&theme=dark&demo=0', { waitUntil: 'networkidle' });
  const mods = await page.evaluate(() => {
    const aPrimarySm = document.querySelector<HTMLElement>('[data-gallery="button"] a.ak-btn--primary.ak-btn--sm')!;
    const btnPrimary = document.querySelector<HTMLElement>('[data-gallery="button"] button.ak-btn--primary')!;
    const aIcon = document.querySelector<HTMLElement>('[data-gallery="button"] a.ak-btn--icon')!;
    const wrap = document.createElement('div');
    wrap.style.width = '300px';
    wrap.innerHTML = `<a class="ak-btn ak-btn--xl ak-btn--block" href="#">XL Block</a>
      <a class="external text ak-btn ak-btn--primary" href="https://example.org">外链主按钮</a>
      <div class="ak-dropdown is-open" style="position:relative;width:300px">
        <ul class="ak-menu ak-menu--right"><li class="ak-menu__item">项</li></ul>
      </div>`;
    document.getElementById('gallery-root')!.append(wrap);
    const aXl = wrap.querySelector<HTMLElement>('a.ak-btn--xl')!;
    const aExt = wrap.querySelector<HTMLElement>('a.external.ak-btn--primary')!;
    const ulRight = wrap.querySelector<HTMLElement>('ul.ak-menu--right')!;
    const dropdownRect = ulRight.parentElement!.getBoundingClientRect();
    const ulRect = ulRight.getBoundingClientRect();
    return {
      aPrimaryBg: getComputedStyle(aPrimarySm).backgroundColor,
      aPrimaryFg: getComputedStyle(aPrimarySm).color,
      btnPrimaryBg: getComputedStyle(btnPrimary).backgroundColor,
      btnPrimaryFg: getComputedStyle(btnPrimary).color,
      aPrimaryMinH: getComputedStyle(aPrimarySm).minHeight,
      aIconPadL: getComputedStyle(aIcon).paddingLeft,
      aIconWidth: aIcon.getBoundingClientRect().width,
      aXlWeight: getComputedStyle(aXl).fontWeight,
      aXlWidth: aXl.getBoundingClientRect().width,
      aExtBg: getComputedStyle(aExt).backgroundColor,
      aExtFg: getComputedStyle(aExt).color,
      aExtPadR: getComputedStyle(aExt).paddingRight,
      aExtAfter: getComputedStyle(aExt, '::after').content,
      ulRightAligned: ulRect.left > dropdownRect.left && Math.abs(ulRect.right - dropdownRect.right) < 0.5,
      ulWidth: ulRect.width,
    };
  });
  expect(mods.aPrimaryBg).toBe(mods.btnPrimaryBg);
  expect(mods.aPrimaryMinH).toBe('30px');
  expect(mods.aIconPadL).toBe('0px');
  expect(mods.aIconWidth).toBe(38);
  expect(mods.aXlWeight).toBe('700');
  expect(mods.aXlWidth, 'a.ak-btn--block 不应溢出 300px 容器').toBe(300);
  expect(mods.aExtBg, '外链主按钮保留按钮底色').toBe(mods.btnPrimaryBg);
  expect(mods.aExtFg, '外链主按钮保留按钮前景色').toBe(mods.btnPrimaryFg);
  expect(mods.aExtPadR, '外链主按钮保留右内边距').toBe('16px');
  expect(mods.aExtAfter, '外链主按钮不画正文外链箭头').toBe('none');
  expect(mods.ulRightAligned, 'ul.ak-menu--right 应右对齐，不被 ul.ak-menu 的 left:0 拉满').toBe(true);
  expect(mods.ulWidth).toBeLessThan(300);

  // 组合伪类 :visited:hover（单态强推测不出）：Arknights 下主按钮与页眉眼镜按钮均保持可读前景色
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeId } = await cdp.send('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: '[data-gallery="button"] a.ak-btn--primary.ak-btn--sm',
  });
  await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['visited', 'hover'] });
  const { computedStyle } = await cdp.send('CSS.getComputedStyleForNode', { nodeId });
  const styleMap = Object.fromEntries(computedStyle.map(p => [p.name, p.value]));
  expect(styleMap.color, 'a.ak-btn--primary:visited:hover 仍用按钮前景色').toBe(mods.btnPrimaryFg);
  expect(styleMap.color, '前景色与悬停底色不得撞色').not.toBe(styleMap['background-color']);
});
