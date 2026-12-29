import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import ts from 'typescript';
import { collection } from '../src/collection.js';
import { createProjectIndex, projectDictionary, slugFor } from '../src/lib/projectDictionary.js';

// Read only literal catalog fields. No browser, credentials or network required.
const source = readFileSync('src/main.jsx', 'utf8');
const ast = ts.createSourceFile('main.jsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX);
const declarations = ast.statements.flatMap(s => s.declarationList?.declarations ?? []);
const get = key => declarations.find(d => d.name.text === key).initializer;
const field = (obj, key) => obj.properties.find(p => p.name?.text === key)?.initializer;
const groups = JSON.parse(get('workMenuCategories').getText());
const records = get('projectRecords').elements.flatMap(obj => {
  if (ts.isSpreadElement(obj)) {
    assert.equal(obj.expression.text, 'collection');
    return collection;
  }
  const title = field(obj, 'title');
  return [{
    id: field(obj, 'id').text,
    title: { zh: field(title, 'zh').text, en: field(title, 'en').text },
    video: field(obj, 'detailVideo')?.text,
    poster: field(obj, 'detailVideoPoster')?.text,
  }];
});
const index = createProjectIndex(records, groups);
const active = new Set(index.projects.map(p => p.id));
assert.equal(new Set(records.map(p => p.id)).size, records.length, 'Duplicate record ID');
for (const id of Object.keys(projectDictionary)) assert(active.has(id), 'Unknown dictionary ID: ' + id);
for (const { id } of records) assert(index.resolve(id), 'Unlisted project or missing redirect: ' + id);
for (const { id, title } of index.projects) {
  assert.equal(index.resolve(slugFor(id)), id);
  for (const name of [title.zh, title.en, ...(projectDictionary[id]?.names ?? [])]) {
    assert.deepEqual([...index.mentioned(name)], [id], name);
  }
}
for (const [old, target] of Object.entries({
  'ufei-precision-cabinet': 'vertical-precision-storage',
  'capstone-device': 'miro-hardware',
  'miro-governance': 'miro',
  'tcm-systems': 'tcm-kg',
  'momenta-software': 'momenta',
  'momenta-hardware': 'momenta-touch',
})) assert.equal(index.resolve(old), target, old);
for (const [query, target] of Object.entries({
  '打开卧式柜': 'horizontal-cabinet', '打开卧式高精度柜': 'horizontal-precision-storage',
  '打开立式柜': 'vertical-precision-storage', '打开复合转盘': 'cat-turntable',
  'open Momenta Touch': 'momenta-touch', '打开 Momenta 音乐交互': 'momenta',
  'show Miro hardware': 'miro-hardware', 'Miro AI 治理文档': 'miro',
  '打开古籍方剂网络': 'tcm-kg', '打开小米骨传导耳机': 'xiaomi-cmf',
  '打开杯中杯': 'cup-cup', '水疗': 'cross-ripple', '词义消歧': 'cbs5502',
  '打开 WasteFlow': 'sport',
})) assert.deepEqual([...index.mentioned(query)], [target], query);
for (const q of ['自动驾驶', '地图', 'map', '打开健身教练']) assert.equal(index.mentioned(q).size, 0, q);
assert.deepEqual(index.mentioned('Miro 硬件和 Momenta Touch'), new Set(['miro-hardware', 'momenta-touch']));
assert.doesNotMatch(get('projectShortCopy').getText(), /fitness form coach|摄像头姿态训练/i);
const menu = ts.createSourceFile('menu.js', readFileSync('public/menu.js', 'utf8'), ts.ScriptTarget.Latest, true);
let hero;
function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.text === 'projects' && ts.isElementAccessExpression(node.initializer)) {
    hero = JSON.parse(node.initializer.expression.getText());
  }
  ts.forEachChild(node, visit);
}
visit(menu);
assert.equal(hero?.length, 5, 'Expected five homepage groups');
for (const [slug] of hero.flat()) assert(active.has(index.resolve(slug)), 'Unknown cover: ' + slug);

// Progressive MP4s must put the track index before media. Fragmented exports
// caused the player to issue dozens of range requests before showing frame 1.
const films = index.projects.filter(p => p.video);
for (const { video, poster, id } of films) {
  assert(poster && existsSync('public' + poster.split('?')[0]), 'Missing film poster: ' + id);
  const data = readFileSync('public' + video.split('?')[0]);
  const boxes = [];
  for (let i = 0; i < data.length;) {
    const n = data.readUInt32BE(i);
    assert(n >= 8 && i + n <= data.length, 'Invalid MP4 box: ' + id);
    boxes.push(data.toString('ascii', i + 4, i + 8));
    i += n;
  }
  assert(boxes.includes('moov') && boxes.indexOf('moov') < boxes.indexOf('mdat') && !boxes.includes('moof'),
    id + ': expected progressive MP4 with faststart');
}
console.log('Verified', active.size, 'projects,', hero.flat().length, 'home links,', films.length, 'films and project names/routes.');
