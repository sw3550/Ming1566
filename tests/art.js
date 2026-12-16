// 游戏、图录和静态样张必须指向同一版画。测试不需要先启动 Vite。
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { CH } from '../src/data/characters.js';
import { EV } from '../src/data/events.js';
import { OFF } from '../src/data/offices.js';
import { TASKS } from '../src/data/tasks.js';
import { XS } from '../src/data/xinsi.js';
import { FACE, EVENT, TASK, THOUGHT, ICON, TABLE, BACK, CORNER } from '../src/ui/art.js';

const text = path => readFileSync(path, 'utf8');
const manifest = JSON.parse(text('docs/visual-assets.json'));
const { items } = manifest;

function embedded(page) {
  const block = text('docs/visual-' + page + '.html').match(/<script [^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(block, page + ' 缺少内嵌图录');
  return JSON.parse(block[1]);
}

assert.ok(isDeepStrictEqual(embedded('gallery'), manifest), '图录与清单不同步');
const samples = embedded('table').art;
const atlas = text('docs/visual-atlas.html');
const game = { ...FACE, ...EVENT, ...THOUGHT, ...TASK, ...ICON, 朝堂: TABLE, 心思牌: BACK, 边角: CORNER };
const names = list => list.map(x => x.k);
for (const [keys, pictures] of [[['嘉靖', ...names(CH)], FACE], [names(EV), EVENT], [names(XS), THOUGHT], [names(TASKS), TASK]]) {
  assert.deepEqual(keys.sort(), Object.keys(pictures).sort());
}
for (const key of [...Object.keys(OFF), ...CH.filter(c => c.t === '主动').map(c => c.s)]) {
  assert.ok(ICON[key], key + ' 缺少图标');
}

const files = new Set();
let total = 0;
for (const item of items) {
  const { id, name, preferred, original, alternates = [] } = item;
  const path = preferred.path;
  const gamePath = path.replace('assets/visual/', 'assets/game/');
  assert.equal(game[name], pathToFileURL(gamePath).href, name + ' 的游戏用图有误');
  assert.equal(samples.find(a => a.id === id)?.src, '../' + path, name + ' 的样张有误');
  assert.ok(atlas.includes('src="../' + path + '"'), name + ' 未在总览中使用推荐版');
  for (const image of [preferred, original, ...alternates].filter(Boolean)) {
    const bytes = readFileSync(image.path);
    assert.equal(bytes.length, image.bytes, image.path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), image.sha256, image.path);
    files.add(image.path);
    total += bytes.length;
  }
}
assert.equal(files.size, manifest.fileCount);
assert.equal(items.length, manifest.count);
assert.equal(total, manifest.totalBytes);
assert.equal(items.filter(i => i.original).length, manifest.changedItems);
assert.equal(items.reduce((sum, i) => sum + i.preferred.bytes, 0), manifest.preferredBytes);
console.log('美术检查通过，' + items.length + ' 项推荐版、' + files.size + ' 个文件。');
