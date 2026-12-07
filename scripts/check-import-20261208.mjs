import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const report = JSON.parse(read('data/imports/nangang-taipai-20261208.json'));
const evaluate = source => JSON.parse(JSON.stringify(runInNewContext(`${source}; spots`)));
const original = evaluate(execFileSync('git', ['show', `${report.baseCommit}:data/spots.js`], {cwd: root, encoding: 'utf8'}));
const current = evaluate(read('data/spots.js'));
const html = read('index.html');
const allowed = new Set([...html.matchAll(/data-type="([^"]+)"/g)].map(m => m[1]));
const normalizedName = name => name.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
const names = new Set();
let changed = 0;

assert.equal(original.length, report.originalSpotCount);
assert.equal(current.length, original.length + report.newSpotCount);
for (const [i, before] of original.entries()) {
  const after = current[i];
  assert.equal(after.name, before.name, `原店名或順序改變：${before.name}`);
  assert.ok(after.note.startsWith(before.note), `原介紹遺失：${before.name}`);
  for (const key of Object.keys(before).filter(key => !['type', 'note'].includes(key))) {
    assert.deepEqual(after[key], before[key], `既有欄位改變：${before.name}/${key}`);
  }
  for (const type of before.type) assert.ok(after.type.includes(type));
  if (JSON.stringify(before) !== JSON.stringify(after)) changed++;
}
assert.equal(changed, report.updatedExistingCount);
for (const spot of current) {
  const name = normalizedName(spot.name);
  assert.ok(!names.has(name), `店名重複：${spot.name}`);
  names.add(name);
}
for (const spot of current.slice(original.length)) {
  for (const key of ['name', 'address', 'area', 'note', 'coordinateSource']) assert.ok(spot[key]?.trim(), `${spot.name}缺${key}`);
  assert.ok(spot.note.length <= 50, `${spot.name}文案過長`);
  assert.ok(spot.type.length && spot.type.every(type => allowed.has(type)), `${spot.name}類型無效`);
  assert.ok(Array.isArray(spot.coords) && spot.coords.length === 2);
  assert.ok(spot.coords.every(Number.isFinite));
  assert.ok(spot.coords[0] > 24 && spot.coords[0] < 26 && spot.coords[1] > 121 && spot.coords[1] < 122);
  assert.ok(!Object.hasOwn(spot, 'hours'));
  const url = new URL(spot.mapUrl);
  assert.equal(url.hostname, 'www.google.com');
  assert.ok(url.searchParams.get('query').includes(spot.address));
}
assert.equal(report.items.length, 160);
const totals = {};
for (const item of report.items) {
  totals[item.action] = (totals[item.action] || 0) + 1;
  if (['新增', '補強既有', '已收錄，保留'].includes(item.action)) {
    const spot = current.find(s => s.name === item.canonicalName);
    assert.ok(spot, `查核清單對應失敗：${item.inputName}`);
    assert.ok(item.evidenceUrls.length && item.evidenceUrls.every(u => new URL(u).protocol === 'https:'));
    if (item.imageGroup.startsWith('台派')) assert.ok(spot.type.includes('台派'));
    if (item.imageGroup.startsWith('南港')) assert.ok(spot.type.includes('美食'));
  }
  if (item.action === '未收錄') assert.ok(item.reason);
}
assert.deepEqual(totals, report.counts);
assert.ok(html.includes('data/spots.js?v=nangang-taipai-20261208'));
console.log(`匯入檢查通過：原有${original.length}筆完整保留、新增${report.newSpotCount}筆、補強${changed}筆；160筆皆可追溯。`);
