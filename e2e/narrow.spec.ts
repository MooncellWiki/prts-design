/**
 * 360px 窄屏溢出回归：验证 Tabs（含 pill 变体置于 flex 容器）、Dialog（sm / md / lg / full + 长标题）、
 * Empty（长无空格标题与说明）与 Voice 解锁条件标签在 360px 视口下不会撑宽整页或产生盒模型溢出。
 */
import { test, expect } from './support/test.ts';

test.use({ viewport: { width: 360, height: 800 } });

test('Tabs：flex 容器内的 pill 页签宽于容器时内部横滑、不撑宽整页，短页签仍紧贴内容', async ({ page }) => {
  await page.goto('/preview/gallery.html?host=bare&theme=dark&demo=0', { waitUntil: 'networkidle' });
  const m = await page.evaluate(() => {
    document.body.innerHTML = `<div class="ak-scope" style="padding:0 16px;box-sizing:border-box">
      <div id="bar" style="display:flex;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--ak-border)">
        <div id="subrow" style="flex:1 0 100%;min-width:0;display:flex;flex-wrap:wrap;gap:8px 16px">
          <div id="tabset-long" class="ak-tabset">
            <div id="tabs-long" class="ak-tabs ak-tabs--pill" role="tablist">
              <button class="ak-tab is-active" type="button">全部<small>4892</small></button>
              <button class="ak-tab" type="button">干员<small>1845</small></button>
              <button class="ak-tab" type="button">NPC<small>2134</small></button>
              <button class="ak-tab" type="button">其他<small>913</small></button>
            </div>
          </div>
        </div>
      </div>
      <div id="short-wrap" style="margin-top:12px">
        <div class="ak-tabset">
          <div id="tabs-short" class="ak-tabs ak-tabs--pill" role="tablist">
            <button class="ak-tab is-active" type="button">全部</button>
            <button class="ak-tab" type="button">主线</button>
          </div>
        </div>
      </div>
    </div>`;
    const root = document.documentElement;
    const subrow = document.getElementById('subrow')!;
    const tabsetLong = document.getElementById('tabset-long')!;
    const tabsLong = document.getElementById('tabs-long')!;
    const tabsShort = document.getElementById('tabs-short')!;
    const shortWrap = document.getElementById('short-wrap')!;
    return {
      docClientW: root.clientWidth,
      docScrollW: root.scrollWidth,
      subrowW: subrow.getBoundingClientRect().width,
      tabsetClientW: tabsetLong.clientWidth,
      tabsetScrollW: tabsetLong.scrollWidth,
      tabsLongRectW: tabsLong.getBoundingClientRect().width,
      tabsLongClientW: tabsLong.clientWidth,
      tabsLongScrollW: tabsLong.scrollWidth,
      tabsShortRectW: tabsShort.getBoundingClientRect().width,
      shortWrapW: shortWrap.getBoundingClientRect().width,
    };
  });
  expect(m.docScrollW, '整页不横向溢出').toBe(m.docClientW);
  expect(m.tabsetScrollW, '.ak-tabset 自身无溢出（含 pill 内边距）').toBeLessThanOrEqual(m.tabsetClientW + 0.5);
  expect(m.tabsLongRectW, 'pill 外框不超过父级宽度').toBeLessThanOrEqual(m.subrowW + 0.5);
  expect(m.tabsLongScrollW, '放不下时由 .ak-tabs 内部横向滚动').toBeGreaterThan(m.tabsLongClientW);
  expect(m.tabsShortRectW, '短 pill 仍紧贴内容不强撑满宽').toBeLessThan(m.shortWrapW);
});

test('Dialog：sm / md / lg / full 在 360px 下不超出视口，长标题断行且关闭按钮不越界', async ({ page }) => {
  await page.goto('/preview/gallery.html?host=bare&theme=dark&demo=0', { waitUntil: 'networkidle' });
  const results = await page.evaluate(() => {
    document.body.innerHTML = `<div class="ak-scope"></div>`;
    const host = document.body.firstElementChild!;
    const sizes = ['', 'ak-dialog--sm', 'ak-dialog--lg', 'ak-dialog--full'];
    return sizes.map(mod => {
      const d = document.createElement('dialog');
      d.className = `ak-dialog ${mod}`.trim();
      d.innerHTML = `<div class="ak-dialog__head">
        <h2 class="ak-dialog__title">char_130_doberm_ex#char_130_doberm_ex_long_unbreakable_asset_id.png</h2>
        <button type="button" class="ak-btn ak-btn--ghost ak-btn--sm ak-btn--icon" aria-label="关闭">✕</button>
      </div><div class="ak-dialog__body">正文</div>`;
      host.append(d);
      d.showModal();
      const r = d.getBoundingClientRect();
      const btn = d.querySelector<HTMLElement>('.ak-btn')!.getBoundingClientRect();
      const info = {
        mod: mod || 'md',
        boxSizing: getComputedStyle(d).boxSizing,
        left: r.left,
        right: r.right,
        width: r.width,
        clientW: d.clientWidth,
        scrollW: d.scrollWidth,
        btnRight: btn.right,
        btnWidth: btn.width,
      };
      d.close();
      return info;
    });
  });
  for (const r of results) {
    expect(r.boxSizing, `${r.mod} 为 border-box`).toBe('border-box');
    expect(r.left, `${r.mod} 左缘在视口内`).toBeGreaterThanOrEqual(0);
    expect(r.right, `${r.mod} 右缘在视口内`).toBeLessThanOrEqual(360 + 0.5);
    expect(r.scrollW, `${r.mod} 长标题不撑出横滚`).toBeLessThanOrEqual(r.clientW + 1);
    expect(r.btnRight, `${r.mod} 关闭按钮在框内`).toBeLessThanOrEqual(r.right + 0.5);
    expect(r.btnWidth, `${r.mod} 关闭按钮不被压扁`).toBeGreaterThanOrEqual(29);
  }
});

test('Empty 与 Voice：长无空格标题 / 说明与超长语音解锁条件不溢出容器', async ({ page }) => {
  await page.goto('/preview/gallery.html?host=bare&theme=dark&demo=0', { waitUntil: 'networkidle' });
  const m = await page.evaluate(() => {
    document.body.innerHTML = `<div class="ak-scope" style="padding:0 16px;box-sizing:border-box">
      <div id="empty" class="ak-empty">
        <div class="ak-empty__title">没有名字里带「char_130_doberm_ex#char_130_doberm_ex_unbreakable_query」的资源</div>
        <div class="ak-fs-xs">https://example.invalid/very/long/unbreakable/path/segment_1234567890_abcdefg</div>
      </div>
      <div class="ak-voice-list" style="margin-top:12px">
        <div class="ak-voice">
          <button type="button" class="ak-voice__play" aria-label="播放"></button>
          <div>
            <div class="ak-voice__title">交谈 1</div>
            <div id="voice-body" class="ak-voice__body">
              <span id="voice-cond" class="ak-voice__cond">提升至精英阶段2且信赖提升至200%并且通关特定剧情关卡后解锁超长条件文案测试</span>
              <div class="ak-voice__text">台词内容</div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
    const root = document.documentElement;
    const empty = document.getElementById('empty')!;
    const voiceBody = document.getElementById('voice-body')!;
    const voiceCond = document.getElementById('voice-cond')!;
    return {
      docClientW: root.clientWidth,
      docScrollW: root.scrollWidth,
      emptyClientW: empty.clientWidth,
      emptyScrollW: empty.scrollWidth,
      condBoxSizing: getComputedStyle(voiceCond).boxSizing,
      voiceBodyRight: voiceBody.getBoundingClientRect().right,
      voiceCondRight: voiceCond.getBoundingClientRect().right,
      voiceBodyClientW: voiceBody.clientWidth,
      voiceBodyScrollW: voiceBody.scrollWidth,
    };
  });
  expect(m.docScrollW, '整页不横向溢出').toBe(m.docClientW);
  expect(m.emptyScrollW, '.ak-empty 长标题 / 说明不溢出').toBeLessThanOrEqual(m.emptyClientW + 1);
  expect(m.condBoxSizing, '.ak-voice__cond 为 border-box').toBe('border-box');
  expect(m.voiceCondRight, '.ak-voice__cond 不超出栏宽').toBeLessThanOrEqual(m.voiceBodyRight + 0.5);
  expect(m.voiceBodyScrollW, '.ak-voice__body 无横滚').toBeLessThanOrEqual(m.voiceBodyClientW + 1);
});
