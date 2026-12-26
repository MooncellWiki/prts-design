/**
 * 把汉字转拼音的 pinyin-pro 抓到 preview/vendor/pinyin-pro/pinyin-pro.js，给配音一览样例 preview/cv-list.html 按首字母分组、排序用。
 *
 *   node scripts/fetch-pinyin-pro.ts
 *
 * 取 npm 包里的 UMD 版（dist/index.js，全局变量 pinyinPro），内容不改：样例页可以直接从 file:// 打开，那里 ES 模块加载不了，只能用普通 <script>。
 * 版本钉死在 VERSION；prts-widgets 实现时用同一个包。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const OUT = join(resolve(import.meta.dirname, '..'), 'preview/vendor/pinyin-pro');
const VERSION = '3.29.5';
const BASE = `https://cdn.jsdelivr.net/npm/pinyin-pro@${VERSION}`;

const get = async (path: string) => {
  const res = await fetch(`${BASE}/${path}`);
  if (!res.ok) throw new Error(`${BASE}/${path} → ${res.status}`);
  return res.text();
};
const [src, license] = await Promise.all([get('dist/index.js'), get('LICENSE')]);
if (!src.includes('.pinyinPro={}')) throw new Error('不是挂 pinyinPro 全局变量的 UMD 版，上游改了打包方式，脚本要跟着改');
const date = new Date().toISOString().slice(0, 10);
await mkdir(OUT, { recursive: true });
await writeFile(join(OUT, 'pinyin-pro.js'), `/* pinyin-pro ${VERSION}（MIT）；${date} 由 scripts/fetch-pinyin-pro.ts 取自 npm pinyin-pro@${VERSION} dist/index.js。许可见同目录 NOTICE.md。 */\n${src.trimEnd()}\n`);
await writeFile(join(OUT, 'NOTICE.md'), `# pinyin-pro

\`pinyin-pro.js\` 是 [pinyin-pro](https://github.com/zh-lx/pinyin-pro) ${VERSION} 的 \`dist/index.js\`，${date} 由 \`scripts/fetch-pinyin-pro.ts\` 取自 npm，内容未改。

- 只给整页样例 \`preview/cv-list.html\` 用：取配音名字的读音，按首字母分组、按拼音排序。
- 重抓：\`node scripts/fetch-pinyin-pro.ts\`（换版本就改脚本里的 \`VERSION\`）。

## 许可

${license.trim()}
`);
console.log(`preview/vendor/pinyin-pro/pinyin-pro.js ← pinyin-pro@${VERSION}（${(Buffer.byteLength(src) / 1024).toFixed(0)} KB）`);
