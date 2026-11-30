import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  compactSearchIndex,
  readSearchIndex,
  runSearch,
  defaultFilters,
  type SearchEntry,
  type Filters,
} from '../src/lib/search';
import {compactSearchIndexes} from '../scripts/compact-search-index';

function example(workId: string, suffix: string, extra: Record<string, unknown> = {}): SearchEntry {
  return {
    slug: workId + ':' + suffix,
    title: '같은 작품 · ' + suffix,
    docType: 'lecture',
    outputs: ['html'],
    summary: '공통 소개 문장을 여러 문단에 반복해 저장하던 검색 자료입니다.',
    frontmatterText: '연구방법론 인과관계',
    frontmatterTags: ['연구방법론'],
    inlineTags: [],
    plainBody: '줄바꿈\n따옴표 " · <태그> · 한글 · emoji 🧪 · ' + suffix,
    originalOrder: workId === 'one' ? 0 : 1,
    workId,
    href: '/talks/' + workId + '/read/#' + suffix,
    kind: 'lecture',
    topics: ['연구방법론'],
    year: '2026',
    course: 'methods',
    ...extra,
  } as SearchEntry;
}

test('compact payload restores interleaved work order, optional fields and exact JSON values', () => {
  const entries = [
    example('one', 'a', {date:'2026-12-01',hasPoster:false,extra:{nil:null,zero:0,empty:'',flags:[false,true]}}),
    example('two', 'a', {hasPoster:true}),
    example('one', 'b', {date:'2026-12-01',hasPoster:false,extra:{nil:null,zero:0,empty:'',flags:[false,true]},segmentTitle:''}),
    example('two', 'b', {hasPoster:true,segmentKind:'poster'}),
  ];
  const original = JSON.stringify(entries);
  const restored = readSearchIndex(JSON.parse(JSON.stringify(compactSearchIndex(entries))));
  assert.deepEqual(restored, entries);
  assert.equal(JSON.stringify(entries), original, 'packing must not modify original entries');
  assert.deepEqual(restored.map(e=>e.slug), ['one:a','two:a','one:b','two:b']);
  assert.equal(Object.hasOwn(restored[0], 'segmentTitle'), false);
  assert.equal(Object.hasOwn(restored[2], 'segmentTitle'), true);
  restored[0].topics.push('독립된 배열');
  assert.deepEqual(restored[2].topics, ['연구방법론']);
  assert.deepEqual(entries[0].topics, ['연구방법론']);
});

test('archive client accepts existing v1, new v2 and empty indexes', () => {
  const entries = [example('one', 'a'), example('one', 'b')];
  assert.deepEqual(readSearchIndex({version:1,entries}), entries);
  assert.deepEqual(readSearchIndex(compactSearchIndex(entries)), entries);
  assert.deepEqual(readSearchIndex({version:1,entries:[]}), []);
  assert.deepEqual(readSearchIndex(compactSearchIndex([])), []);
});

test('invalid compact references and unsupported versions fail instead of dropping search entries', () => {
  const packed = compactSearchIndex([example('one','a')]);
  for (const index of [-1, 0.5, 1])
    assert.throws(()=>readSearchIndex({...packed,entries:[[index,{}]]}), /Invalid compact search entry/);
  assert.throws(()=>readSearchIndex({...packed,version:3}), /Unsupported search index version/);
  assert.throws(()=>readSearchIndex({...packed,entries:[[0,null]]}), /Invalid compact search entry/);
  assert.throws(()=>readSearchIndex({version:1,entries:[{title:'부분 항목'}]}), /Invalid search entry/);
});

for (const language of ['', 'en/']) {
  test(`${language || 'ko/'} full generated index preserves every entry and search result`, async () => {
    const source = await fs.readFile('dist/'+language+'search-index.json','utf8');
    const original = JSON.parse(source);
    assert.equal(original.version, 1, 'reviewed dist index remains v1');
    const entries = readSearchIndex(original);
    const output = JSON.stringify(compactSearchIndex(entries));
    const restored = readSearchIndex(JSON.parse(output));
    assert.deepEqual(restored, entries);
    assert(Buffer.byteLength(output) < Buffer.byteLength(source));
    const topic = entries.find(e=>e.topics.length)?.topics[0] || '';
    const course = entries.find(e=>e.course)?.course || '';
    const cases: Partial<Filters>[] = [
      {q:''}, {q:'상관관계'}, {q:'correlation'}, {q:'p-value'},
      {q:'AI AND 검증'}, {q:'coffee OR smartphone'},
      {q:'#연구방법론'}, {q:'unlikely-query-77319'},
      {q:'',sort:'title'}, {q:'',sort:'oldest'}, {q:'',sort:'relevance'},
      {q:'',resource:'poster'}, {q:'',kind:'lecture'}, {q:'',kind:'motion'},
      {q:'',year:'2026'}, {q:'',topic}, {q:'',course},
      {q:language?'causation':'인과',kind:'lecture',year:'2026',course},
      {q:'',topic,course,sort:'title',view:'list'},
    ];
    for (const filters of cases)
      assert.deepEqual(runSearch(restored,{...defaultFilters,...filters}),runSearch(entries,{...defaultFilters,...filters}),JSON.stringify(filters));
    assert.equal(await fs.readFile('dist/'+language+'search-index.json','utf8'), source);
  });
}

test('deployment compaction changes only the two search files and records measured savings', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(),'search-compaction-'));
  try {
    await fs.mkdir(path.join(root,'en'));
    const originals = new Map<string,string>();
    for (const file of ['search-index.json','en/search-index.json']) {
      const source = await fs.readFile('dist/'+file,'utf8');
      originals.set(file,source);
      await fs.writeFile(path.join(root,file),source);
    }
    await fs.writeFile(path.join(root,'unchanged.html'),'<p>그대로 유지</p>');
    const report = await compactSearchIndexes(root);
    assert.equal(report.files.length,2);
    assert.equal(report.savedBytes,report.files.reduce((n,f)=>n+f.beforeBytes-f.afterBytes,0));
    assert(report.savedBytes > 0);
    for (const file of report.files) {
      const deployed = JSON.parse(await fs.readFile(path.join(root,file.path),'utf8'));
      assert.equal(deployed.version,2);
      assert.deepEqual(readSearchIndex(deployed),readSearchIndex(JSON.parse(originals.get(file.path)!)));
    }
    assert.equal(await fs.readFile(path.join(root,'unchanged.html'),'utf8'),'<p>그대로 유지</p>');
  } finally {
    await fs.rm(root,{recursive:true,force:true});
  }
});
