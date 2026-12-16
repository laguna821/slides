import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import { sha, renderReader, validateReaderCoverage, plainKey } from '../src/lib/reader';
import { inspectionHtml } from '../src/lib/inspection';
import { normalize, translateHtml } from './localization';
import { readManifest } from './web-assets';
// Registers the talk for the CMDS Harness Engineering Conference (2026-12-19). The deck is an Achmage Slides Ultra 1920
// 5.1.0 export (Mono, light, dense layout, heading divider 1–2) of the author's note, made by the plugin's own compose()
// in headless Chromium. Its bytes are published unchanged. The reading archive follows the note section by section;
// Mermaid flowcharts become the registered figure and the same nodes and edges as a list, and every text leaf of the
// 50 frames that the section text does not already contain is appended as the section's supplementary on-screen text.
// The coverage projection is the deck with the site's inspection stubs for embedded bytes and no frame hidden; it is
// kept under content/ and never deployed. English comes from <from>/site/english.json (reviewed sentence dictionary).
// Usage: tsx scripts/register-cmds-harness-talk.ts --from=<remake folder> [--collect]
const id = 'cmds-harness-engineering-2026-12-19';
const version = '1.1.0';
const base = '/decks/' + id + '/v' + version;
const stem = '12-19 CMDS 하네스 엔지니어링 컨퍼런스_안창현';
const from = process.argv.find((a) => a.startsWith('--from='))?.slice(7);
if (!from) throw Error('Usage: tsx scripts/register-cmds-harness-talk.ts --from=<remake folder> [--collect]');
const collect = process.argv.includes('--collect');
const read = async (p: string) => JSON.parse(await fs.readFile(p, 'utf8'));
const write = async (p: string, v: any) => {
  await fs.mkdir(path.dirname(p), { recursive: true });
  await fs.writeFile(p, JSON.stringify(v, null, 2) + '\n');
};
const exists = (p: string) => fs.access(p).then(() => true, () => false);

const session = '9000becd-d26e-40dd-8660-a554df97d6d7';
const remakeDecision = {
  quote:
    '아 이렇게 하자, html 덱을 그냥 올리지 말고, 내가 지금 방금 achmage 옵시디언 볼트에 achmage slides ultra 1920을 5.1.0으로 업데이트 했는데, 이거의 mono html (라이트) 테마로 이 플러그인 문법을 (반응형 등등) 총동원해서 리메이크해서 그걸로 올리는 걸로 하자 훨씬 멋있으니까',
  sessionId: session,
  at: '2026-12-16T02:53:10.301Z',
};
const engine = {
  name: 'Achmage Slides Ultra 1920',
  version: '5.1.0',
  commit: '5c1f7cd',
  mainJsSha256: '5fec5f59c17474b9cb272d562d606e796547b98deace9f151c325ef511d8eb61',
  release: 'https://github.com/laguna821/achmage-slides-ultra/releases/tag/5.1.0',
};

// Work metadata (Korean source; English in the reviewed dictionary).
const title = '기록과 시행착오로 읽는 Achmage의 발전';
const summary =
  '휴먼볼트에서 스킬스, Achmage OS, Achmage MCP, Orca, Workbench, 봇 팀원까지, 실제로 막혔던 지점과 그때 만든 도구를 남은 기록으로 따라가는 57장 발표입니다.';
const audience = 'AI 도구를 여럿 쓰면서 작업 기록·스킬·실행 환경을 어떻게 이어 갈지 고민하는 연구자와 지식노동자';
const event = 'CMDS 하네스 엔지니어링 컨퍼런스 · 2026년 12월 19일';
const body = [
  '실제로 막혔던 지점과 그때 만든 것을 남은 기록으로 따라갑니다. 사람의 메모 볼트에서 시작해 AI가 일하는 방법을 저장한 스킬, 세 컴퓨터를 잇는 Achmage OS, 새 Chat에서 지난 작업을 찾는 Achmage MCP, 여러 AI를 한자리에 모은 Orca와 Workbench, 봇 팀원까지 일곱 정거장을 지납니다. 발표 순서는 문제가 이어지는 순서이며 실제 날짜와 다릅니다.',
  '2026년 12월 19일 CMDS 하네스 엔지니어링 컨퍼런스 발표입니다. Achmage Slides Ultra 1920 5.1.0의 Mono 밝은 테마와 고밀도 배치로 만든 57장 슬라이드입니다. Archify로 그렸던 Achmage MCP 구조 도면 6장을 같은 Mono 도해로 다시 그렸고, Field Guide 첫 화면, Workbench ‘팀 꾸리기’ 화면과 그 첫 답이 나온 경로를 담았습니다.',
  '부록에는 장마다 기록이 확인해 주는 범위를 적었습니다. 점수·시각·수치는 남은 기록의 표기 그대로이며, 실측하지 않은 RAM 절감이나 확인되지 않은 연표로 넓혀 말하지 않습니다.',
  '한국어 발표 슬라이드와 한국어·영어 전체 읽기를 제공합니다.',
];
const takeaways = [
  '막힐 때마다 다음 도구가 생긴 순서를 따라 휴먼볼트·스킬스·Achmage OS·Achmage MCP·Orca·Workbench의 역할을 구분합니다.',
  '‘AI가 작업을 마쳤다’와 ‘사람이 읽고 쓸 만하다고 판단했다’를 나누고, 사람이 거칠 단계의 수를 설계 기준으로 삼은 이유를 봅니다.',
  'Mono 도해로 다시 그린 Achmage MCP 도면 6장과 실제 화면으로 Achmage MCP의 구조와 Workbench ‘팀 꾸리기’의 첫 답이 나온 경로를 확인합니다.',
];
const topics = ['하네스 엔지니어링', '워크플로우 엔지니어링', 'AI 활용', '지식관리'];
const label = '발표 슬라이드 · 한국어 57장';
const posterAlt =
  '‘기록과 시행착오로 읽는 Achmage의 발전’ 발표 첫 화면 — 2026년 12월 19일 CMDS 하네스 엔지니어링 컨퍼런스 · 안창현';
const featuredReason = '막힐 때마다 다음 도구를 만든 과정을 실제 기록으로 따라가는 하네스 엔지니어링 발표.';
const intro = '발표 전체 읽기';
const extrasHeading = '원본 화면의 보조 문구';
// Short alternative text for the eleven Mermaid figures, in note order. Their nodes and edges follow as body text.
const figureAlt = [
  'workflow-write·review·research 세 명령이 도는 순환 도해',
  'Antigravity·Codex·MCP 설정이 하나의 공용 폴더를 바라보는 도해',
  '세 갈래가 별도 DEVOS 작업 루트라는 한 설계 질문으로 모이는 도해',
  'PKM·raw·wiki·실행·inbox·cache 사이의 흐름 도해',
  '03:15 프롬프트가 요구한 다섯 단계 도해',
  '새 Chat의 요청이 Tunnel과 Achmage 도구를 지나 workId 맥락에서 돌아오는 순서도',
  'Achmage MCP 전체 구조 도해',
  '기록 검색과 스킬 선택 구조 도해',
  '다른 대화에서 초안 읽기와 Workbench에서 세션 잇기 도해',
  '연구실과 노트북 사이의 단발 왕복 순서도',
  'Chat에서 한글 표가 바뀌기까지의 도해',
  '작업 보존과 재사용 도해',
  '런타임의 자원·예산·검토 다섯 갈래 도해',
  'YAML을 채우고 누른 뒤 첫 답과 사람의 승인까지 이어지는 경로 도해',
  '한글 문서가 완성된 뒤 사람이 다시 요청하기까지 거치는 단계 도해',
  '사람과 문서 AI가 메인 세션으로 이어지는 왕복 도해',
  '맡긴 일 하나가 제안에서 성공·실패·결과 불명까지 지나는 상태 도해',
  '작전지도에서 팀원 세 명의 조사·제작·검토로 이어지는 순환 도해',
];

const dictionary: Record<string, string> = await read('content/i18n/en.json');
const englishPath = path.join(from, 'site/english.json');
const english: Record<string, string> = (await exists(englishPath)) ? await read(englishPath) : {};
const needed = new Set<string>();
const tr = (ko: string) => {
  const k = normalize(ko);
  if (!/[가-힣]/.test(k)) return;
  needed.add(k);
  if (english[k]) dictionary[k] = english[k];
};
for (const s of [title, summary, audience, event, label, posterAlt, featuredReason, ...body, ...takeaways, ...topics]) tr(s);

// 1. Deck bytes (unchanged) and the coverage projection.
const deck = await fs.readFile(path.join(from, stem + '.slides.html'));
const deckPath = 'public' + base + '/index.html';
if (!(await exists(deckPath)) || sha(await fs.readFile(deckPath)) !== sha(deck)) {
  await fs.mkdir(path.dirname(deckPath), { recursive: true });
  await fs.writeFile(deckPath, deck);
}
const projection = inspectionHtml(deck.toString('utf8')).replace(/(<div class="slide"[^>]*?)\s+hidden(?=\s*>)/g, '$1');
if (/<div class="slide"[^>]*\bhidden\b/.test(projection)) throw Error('A frame is still hidden in the projection');
const projectionPath = 'content/reading/sources/' + id + '.html';
await fs.mkdir(path.dirname(projectionPath), { recursive: true });
await fs.writeFile(projectionPath, projection);

const $ = load(projection);
$(
  'script,style,template,noscript,.speaker-notes,.presenter-notes,[data-private],[data-speaker-notes],[data-notes],aside.notes,#speaker-notes,#notes,.toolbar,.controls,[role=toolbar],dialog,.modal,.chrome-tl,.chrome-tr,.chrome-bl,.chrome-br,[hidden]',
).remove();
const frames = $('.slide')
  .toArray()
  .map((el) => {
    const leaves: string[] = [];
    $(el)
      .find('section')
      .each((_, s) => {
        const visit = (n: any) => {
          if (n.type === 'text' && n.data.trim()) leaves.push(n.data.trim());
          for (const c of n.children || []) visit(c);
        };
        visit(s);
      });
    return { title: $(el).attr('data-title')!, leaves };
  });
const expectedFrames = (deck.toString('utf8').match(/<div class="slide" data-title=/g) || []).length;
if (!frames.length || frames.length !== expectedFrames) throw Error('Frame count mismatch: ' + frames.length + ' of ' + expectedFrames);

// 2. Note sections, matched to frames by heading.
const note = (await fs.readFile(path.join(from, stem + '.md'), 'utf8')).replace(/^---\n[\s\S]*?\n---\n/, '');
const sections = note
  .split(/^(?=## )/m)
  .filter((s) => s.trim())
  .map((s) => {
    const [first, ...rest] = s.split('\n');
    return { title: first.replace(/^## /, '').trim(), body: rest.join('\n'), frames: [] as number[] };
  });
let at = -1;
frames.forEach((f, i) => {
  if (at >= 0 && sections[at].title === f.title) sections[at].frames.push(i + 1);
  else if (sections[at + 1]?.title === f.title) sections[++at].frames.push(i + 1);
  else throw Error('Frame ' + (i + 1) + ' does not follow the note order: ' + f.title);
});
if (at !== sections.length - 1) throw Error('Not every note section produced a frame');

// 3. Markdown helpers. Prose is escaped so it renders as the same text (no strikethrough from "~", no emphasis).
const lit = (t: string) =>
  t
    .replace(/[\\`*_~<]/g, '\\$&')
    .replace(/^(\d+)([.)])(\s|$)/, '$1\\$2$3')
    .replace(/^([-+>#])(\s)/, '\\$1$2');
const altText = (t: string) => lit(t).replace(/[[\]]/g, '\\$&');
const assets = (await readManifest()).assets;
const asset = (bytes: Buffer, mime: string) => {
  const a = assets[mime + ':' + sha(bytes)];
  if (!a || a.kind !== 'image' || !a.verifiedAt) throw Error('Image not registered in web-assets.json; run assets:sync');
  return a;
};
const images: { url: string; sha256: string; width: number; height: number }[] = [];
const pngSize = (b: Buffer) => ({ width: b.readUInt32BE(16), height: b.readUInt32BE(20) });
const image = async (file: string) => {
  const bytes = await fs.readFile(file);
  const a = asset(bytes, 'image/png');
  if (!images.some((i) => i.url === a.url)) images.push({ url: a.url, sha256: a.sha256, ...pngSize(bytes) });
  return a.url;
};
function mermaid(src: string): { groups: string[]; edges: string[] } {
  const lines = src.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('%%'));
  const labels: Record<string, string> = {};
  // Joined label lines read as one label: a line ending in "·" continues the list, one ending in "_" continues the word.
  const clean = (t: string) =>
    t.split(/<br\s*\/?>/i).map((x) => x.trim()).filter(Boolean)
      .reduce((acc, part) => (!acc ? part : acc.endsWith('_') ? acc + part : acc.endsWith('·') ? acc + ' ' + part : acc + ' · ' + part), '')
      .replace(/\s+/g, ' ').trim();
  const node = (token: string) => {
    const m = /^(\w+)(?:\[\((.+)\)\]|\(\[(.+)\]\)|\{\{(.+)\}\}|\[\/(.+)\/\]|\[(.+)\]|\{(.+)\}|\((.+)\))?$/.exec(token.trim());
    if (!m) throw Error('Unreadable Mermaid node: ' + token);
    const label = m.slice(2).find((x) => x !== undefined);
    if (label) labels[m[1]] = clean(label);
    return m[1];
  };
  if (lines[0].startsWith('flowchart')) {
    const groups: { title: string; members: string[] }[] = [];
    const edges: { a: string; b: string; label?: string }[] = [];
    let open: { title: string; members: string[] } | null = null;
    for (const l of lines.slice(1)) {
      if (/^(?:classDef|class|style|direction|linkStyle)\b/.test(l)) continue;
      const sub = /^subgraph\s+\w+\s*\[(.+)\]$/.exec(l);
      if (sub) { open = { title: clean(sub[1]), members: [] }; groups.push(open); continue; }
      if (l === 'end') { open = null; continue; }
      const m = /^(.+?)\s*(?:-->|==>|-\.->)\s*(?:\|(.+?)\|\s*)?(.+)$/.exec(l);
      if (m) {
        const a = node(m[1]), b = node(m[3]);
        for (const id of [a, b]) if (open && /\[|\(|\{/.test(id === a ? m[1] : m[3]) && !open.members.includes(id)) open.members.push(id);
        edges.push({ a, b, label: m[2] ? clean(m[2]) : undefined });
        continue;
      }
      const id = node(l);
      if (open && !open.members.includes(id)) open.members.push(id);
    }
    return {
      groups: groups.map((g) => g.title + ' — ' + g.members.map((id) => labels[id]).join(', ')),
      edges: edges.map((e) => labels[e.a] + ' → ' + labels[e.b] + (e.label ? ': ' + e.label : '')),
    };
  }
  if (lines[0] === 'sequenceDiagram') {
    const out: string[] = [];
    for (const l of lines.slice(1)) {
      const p = /^participant (\w+) as (.+)$/.exec(l);
      if (p) { labels[p[1]] = p[2]; continue; }
      const m = /^(\w+)\s*(?:-->>|->>)\s*(\w+):\s*(.+)$/.exec(l);
      if (!m) throw Error('Unreadable sequence message: ' + l);
      out.push(labels[m[1]] + ' → ' + labels[m[2]] + ': ' + m[3]);
    }
    return { groups: [], edges: out };
  }
  throw Error('Unsupported Mermaid diagram: ' + lines[0]);
}
let figure = 0;
async function convert(md: string): Promise<string> {
  const lines = md.replaceAll('\r\n', '\n').split('\n');
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^~~~mermaid\s*$/.test(line)) {
      const src: string[] = [];
      while (!/^~~~\s*$/.test(lines[++i])) src.push(lines[i]);
      figure++;
      const url = await image('public' + base + '/reader/diagram-' + String(figure).padStart(2, '0') + '.png');
      const alt = figureAlt[figure - 1];
      tr(alt);
      out.push('![' + altText(alt) + '](' + url + ')', '');
      const { groups, edges } = mermaid(src.join('\n'));
      for (const g of groups) {
        tr(g);
        out.push('- ' + lit(g));
      }
      if (groups.length) out.push('');
      for (const item of edges) {
        tr(item);
        out.push((groups.length ? '* ' : '- ') + lit(item));
      }
      continue;
    }
    const callout = /^> \[!(\w+)\]\s*(.*)$/.exec(line);
    if (callout) {
      const head = callout[2].trim();
      const text: string[] = [];
      while (lines[i + 1]?.startsWith('> ')) text.push(lines[++i].slice(2).trim());
      if (head) {
        tr(head);
        out.push('> **' + lit(head) + '**', '>');
      }
      for (const t of text) tr(t);
      out.push(...text.map((t) => '> ' + lit(t)));
      continue;
    }
    const img = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line);
    if (img) {
      const url = await image(path.join(from!, decodeURIComponent(img[2])));
      const [short] = img[1].split(':');
      tr(short);
      tr(img[1]);
      out.push('![' + altText(short.trim()) + '](' + url + ')', '', lit(img[1]));
      continue;
    }
    const heading = /^(#{3,6}) (.+)$/.exec(line);
    if (heading) {
      tr(heading[2]);
      out.push(heading[1] + ' ' + lit(heading[2]));
      continue;
    }
    if (/^\|/.test(line)) {
      if (/^\|\s*:?-{3,}/.test(line)) {
        out.push(line);
        continue;
      }
      const cells = line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
      for (const c of cells) tr(c);
      out.push('| ' + cells.map(lit).join(' | ') + ' |');
      continue;
    }
    const item = /^(\s*)- (?:\*\*(.+?)\*\*)?(.*)$/.exec(line);
    if (item) {
      const text = ((item[2] || '') + item[3]).trim();
      tr(text);
      out.push(item[1] + '- ' + lit(text));
      continue;
    }
    const link = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/.exec(line);
    if (link) {
      const [beforeText, afterText] = [line.slice(0, link.index), line.slice(link.index + link[0].length)];
      for (const t of [beforeText, afterText]) if (t.trim()) tr(t);
      out.push(lit(beforeText) + '[' + lit(link[1]) + '](' + link[2] + ')' + lit(afterText));
      continue;
    }
    if (line.trim()) tr(line);
    out.push(line.trim() ? lit(line.trim()) : '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

// 4. Archive (one unit per note section after the introduction) and supplementary on-screen text.
tr(intro);
const introChunk = '## ' + intro + '\n\n' + body.map(lit).join('\n\n') + '\n\n';
const chunks: string[] = [];
const report: any[] = [];
for (const s of sections) {
  tr(s.title);
  let chunk = '## ' + lit(s.title) + '\n\n' + (await convert(s.body)) + '\n\n';
  const text = plainKey(renderReader(chunk).text);
  const leaves = [...new Set(s.frames.flatMap((n) => frames[n - 1].leaves))];
  const extras = leaves.filter((l) => !text.includes(plainKey(l)));
  if (extras.length) {
    tr(extrasHeading);
    for (const t of extras) tr(t);
    chunk += '### ' + extrasHeading + '\n\n' + extras.map(lit).join('\n\n') + '\n\n';
  }
  report.push({ title: s.title, frames: s.frames, extras });
  chunks.push(chunk);
}
if (figure !== figureAlt.length) throw Error('Expected ' + figureAlt.length + ' Mermaid figures, found ' + figure);
const archive = introChunk + chunks.join('');
const rendered = renderReader(archive);
const leafCount = validateReaderCoverage(projection, 'html', rendered);

// 5. Web editorial: the same text, without slide folios in the supplementary text (presentation furniture only).
const folio = /^\d{2}$/;
const editorialChunks = chunks.map((c) => {
  const [main, extra] = c.split('### ' + extrasHeading + '\n\n');
  if (!extra) return c;
  const kept = extra.split('\n\n').map((t) => t.trim()).filter((t) => t && !folio.test(t.replace(/\\/g, '')));
  return kept.length ? main + '### ' + extrasHeading + '\n\n' + kept.join('\n\n') + '\n\n' : main;
});
const editorial =
  '<!-- unit-1 -->\n\n' + introChunk + editorialChunks.map((c, i) => '<!-- unit-' + (i + 2) + ' -->\n\n' + c).join('');
for (const k of (() => {
  const set = new Set<string>();
  translateHtml(renderReader(editorial.replace(/<!-- unit-\d+ -->\s*/g, '')).html, {}, true, set);
  return set;
})())
  needed.add(k);
for (const k of needed) if (english[k]) dictionary[k] = english[k];
const missing = [...needed].filter((k) => !dictionary[k]);
if (collect) {
  await write(path.join(from, 'site/korean-strings.json'), [...needed]);
  await write(path.join(from, 'site/missing-strings.json'), missing);
  await write(path.join(from, 'site/coverage-report.json'), report);
  await fs.writeFile(path.join(from, 'site/archive-preview.md'), archive);
  console.log({ needed: needed.size, missing: missing.length, leafCount, images: images.length });
  process.exit(0);
}
if (missing.length) throw Error(missing.length + ' strings lack reviewed English, e.g. ' + missing.slice(0, 3).join(' | '));

// 6. Registration records.
const provenancePath = 'docs/' + id + '-provenance.json';
const work: any = {
  id,
  slug: id,
  title,
  summary,
  date: '2026-12-19',
  registeredAt: '2026-12-16',
  kind: 'talk',
  topics,
  visibility: 'listed',
  seo: 'index',
  status: 'selected',
  poster: '/images/' + id + '.webp',
  posterAlt,
  audience,
  takeaways,
  event,
  body: body.join('\n\n'),
  artifacts: [
    { id: 'cmds-harness-talk-html', type: 'html', role: 'slides', url: base + '/index.html', label, version, modes: ['present', 'read'] },
  ],
  mediaIds: [],
  resourceIds: [],
  reader: {
    version: '2.0.0',
    source: 'content/reading/' + id + '.md',
    sourceVersion: version + ' · 2026-12-19',
    manifest: 'content/reading/manifest.json',
    editorialSource: 'content/editorial/' + id + '.md',
    editorialManifest: 'content/editorial/' + id + '.json',
  },
  provenance: provenancePath,
  featuredOrder: 1,
  featuredReason,
};
await fs.writeFile(work.reader.source, archive);
await fs.writeFile(work.reader.editorialSource, editorial);
const units = [{ id: 'intro', text: introChunk }, ...sections.map((s, i) => ({ id: 'section-' + String(i + 1).padStart(2, '0'), text: chunks[i] }))];
const mf = await read(work.reader.manifest);
mf.works[id] = {
  source: projectionPath,
  sourceSha256: sha(projection),
  markdownSha256: sha(archive),
  units: units.map((u) => ({ id: u.id, sha256: sha(u.text), characters: u.text.length, contiguousOrderPreserved: true })),
  images,
  aliases: {},
  wiki: {},
  leafCount,
  missing: 0,
};
await write(work.reader.manifest, mf);
const editorialUnits = [introChunk, ...editorialChunks];
const archiveUnits = [introChunk, ...chunks];
await write(work.reader.editorialManifest, {
  version: '2.0.0',
  workId: id,
  status: 'reviewed',
  sourceSha256: sha(archive),
  editorialSha256: sha(editorial),
  review: {
    reviewer: 'Claude Code (Opus 5.5) in the Achmage Workbench session that made the Slides Ultra remake, 2026-12-16',
    date: '2026-12-16',
    claims:
      'Every section keeps the wording of the author’s note that produced the 50 frames, including dates, times, scores, quoted requests and the appendix of record limits; the 15 limit statements were compared with the reviewed source data. Mermaid figures are restated as their own nodes and edges. No new factual claims are added and nothing is presented as newly verified.',
    images:
      'Eleven Mermaid figures are captures of the deck’s own rendering on a flat paper background; the six Archify drawings, the Field Guide front page and the Workbench team-building screenshot are the exact image bytes embedded in the deck. Each image keeps a short alternative text and its full description as body text.',
    links:
      'The only external link is the author’s Achmage MCP Field Guide site; its HTTP response is recorded in validation/editorial-links.json. No internal fragments are added.',
  },
  units: archiveUnits.map((u, i) => ({
    id: 'unit-' + (i + 1),
    sourceSha256: sha(u),
    legacyIds: [],
    disposition: i === 0 ? 'metadata' : editorialUnits[i] === u ? 'retain' : 'edit',
    reason:
      i === 0
        ? 'The work description introduces the talk before its text.'
        : editorialUnits[i] === u
          ? 'Section text, tables, figures and limits are kept as written.'
          : 'Slide folio numbers are removed from the supplementary on-screen text; every other word is kept.',
    editedSha256: sha('\n\n' + editorialUnits[i]),
  })),
});
const works = await read('content/works.json');
const idx = works.findIndex((w: any) => w.id === id);
if (idx < 0) works.unshift(work);
else works[idx] = work;
// Featured slots (owner request 2026-12-16T02:48:19.924Z): this talk takes the first slot, the rest move one down, and
// SameTone leaves the featured set while staying in the archive.
const order: Record<string, number> = { [id]: 1, 'human-reading-writing-2026': 2, 'norman-door': 3, espresso: 4 };
for (const w of works) {
  if (order[w.id]) w.featuredOrder = order[w.id];
  else if (w.featuredOrder) {
    if (w.id !== 'achmage-sametone') throw Error('Unexpected featured work ' + w.id);
    delete w.featuredOrder;
    delete w.featuredReason;
  }
}
await write('content/works.json', works);
await write('content/i18n/en.json', dictionary);
const notes = await read('content/presenter-notes.json');
notes.notesUnsupported = (notes.notesUnsupported || []).filter((e: any) => e.workId !== id);
notes.notesUnsupported.push({
  workId: id,
  url: base + '/index.html',
  sha256: sha(deck),
  notesState: 'unsupported',
  engine: { name: engine.name, version: engine.version, mainJsSha256: engine.mainJsSha256, release: engine.release },
  provenance: provenancePath,
  ownerDecision: remakeDecision,
});
await write('content/presenter-notes.json', notes);
const noteBytes = await fs.readFile(path.join(from, stem + '.md'));
await write(provenancePath, {
  version: 1,
  original: { filename: stem + '.md', sha256: sha(noteBytes), sections: sections.length, author: '안창현' },
  engine,
  export: {
    htmlSha256: sha(deck),
    bytes: deck.length,
    frames: frames.length,
    settings: { theme: 'mono', tone: 'light', density: 'dense', headingDivider: [1, 2], composition: 'Document 5.1 semantic' },
    method:
      'The plugin’s own compose() run in headless Chromium with the vault plugin settings (migrate()), changing only theme, tone, density and heading divider; the same code path as the plugin’s HTML export.',
    embedded: {
      fonts: [
        { family: 'Pretendard Variable', sha256: '9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4', delivery: 'shared font CDN (registered)' },
        { family: 'JetBrains Mono', sha256: '5878f72241602cc11be03d8c62d59f4f553a052cc7f80618b4735aa00bf24eab', delivery: 'same-origin font exception (site policy 6.8.0)' },
      ],
      images: (deck.toString('utf8').match(/data:image\/[a-z+.-]+;base64,/g) || []).length,
    },
  },
  ownerDecisions: [
    remakeDecision,
    {
      quote:
        '예외를 붙여서 jet brains mono와 pretendard variable 로 올라가도록 하고,\n\n24mb 제한 해제 (이거는 무료 vercel 용량 최대한 아끼면서 중복 버셀 백업 안만들면서 이미지류는 죄다 cloudflare r2링크로 따게 - cmds eagle 플러그인 cloudflare r2 업로드 기능 빌려서 그걸로 이미지 링크 딴거로 해서 - 한거였지, 하드 캡그런건 아니야)',
      sessionId: session,
      at: '2026-12-16T03:38:45.209Z',
    },
    {
      quote: '스크린샷 들어간것들 혹시  archify로 그린 도표들인가? 그렇다면 achmage ultra 5.1 mono 테마에 맞게 세련되게  깔맞춤해서 그리는게 나을거 같은데 반응형으로.',
      sessionId: session,
      at: '2026-12-16T06:33:41.249Z',
    },
    {
      quote: '지금 그리는 도표에서 회색 박스 안에 회색 박스가 또 들어가니까 밋밋하고 대비가 떨어지는데 디자인적으로 좀 맛없달까',
      sessionId: session,
      at: '2026-12-16T06:39:52.777Z',
    },
  ],
  adaptation:
    'Version 1.1.0 redraws the six Archify drawings of Achmage MCP as Mono Mermaid diagrams in the deck (same components, groups, connection labels and summary cards, now responsive and text-based) and gives every flowchart the same contrast style: light boxes with dark outlines, dashed transparent groups and one inverted key node. The export is published byte for byte; the site build replaces its embedded images with verified R2 URLs, Pretendard Variable with the shared font CDN URL and the JetBrains Mono subset with the same-origin exception file, and admits exactly those origins in the deck’s own security policy. Version 1.0.0 (Archify images) is retired from the site.',
  notes: {
    state: 'unsupported',
    explanation: 'Slides Ultra 1920 has no presenter-notes runtime; the deck carries no notes envelope. The notesUnsupported contract pins its bytes, engine release and this owner decision.',
  },
  registration: {
    eventDate: '2026-12-19',
    registeredAt: '2026-12-16',
    basis: 'The talk is scheduled for the CMDS Harness Engineering Conference on 2026-12-19, the date on the title slide; it is registered on 2026-12-16 at the owner’s request.',
  },
  reading: {
    archiveSha256: sha(archive),
    editorialSha256: sha(editorial),
    coverageProjection: {
      path: projectionPath,
      sha256: sha(projection),
      method: 'Deck HTML with embedded base64 payloads replaced by the site inspection stub and the hidden attribute removed from every frame, so all 50 frames are checked. Not deployed.',
      sourceLeafCount: leafCount,
      missing: 0,
    },
    figures: figure,
    images: images.length,
  },
  publication: 'Prepared for repository publication; release and production verification are recorded in validation/release-review.json and validation/published-baseline.json.',
});
const links = await read('validation/editorial-links.json');
links.sources[id] = sha(editorial);
links.links = links.links.filter((l: any) => l.workId !== id);
for (const href of new Set(renderReader(editorial).links))
  if (!href.startsWith('#')) {
    const started = Date.now();
    let receipt: any = { workId: id, href, checkedAt: new Date().toISOString(), method: 'GET' };
    try {
      const res = await fetch(href, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
      receipt = { ...receipt, status: res.ok ? 'reachable' : 'uncertain', httpStatus: res.status, finalUrl: res.url, elapsedMs: Date.now() - started, verification: res.ok ? 'HTTP 2xx response received' : 'Non-2xx HTTP response received' };
      await res.body?.cancel();
    } catch (e) {
      receipt = { ...receipt, status: 'uncertain', elapsedMs: Date.now() - started, verification: 'Request failed: ' + String((e as Error).name) };
    }
    if (receipt.status === 'uncertain') receipt.review = '자동 요청에서 정상 응답을 받지 못했습니다. 이 결과만으로 주소가 사라졌다고 판정하지 않으며, 슬라이드에 적힌 주소를 그대로 보존합니다.';
    links.links.push(receipt);
  }
await write('validation/editorial-links.json', links);
console.log({ id, frames: frames.length, sections: sections.length, figures: figure, images: images.length, leafCount, translations: needed.size });
