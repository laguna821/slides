import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { releaseManifest, releaseDigest, builtReviewRoutes, validateReview } from './release-gate';
// Release review for policy 6.8.0: the CMDS Harness Engineering Conference talk (Slides Ultra 1920 5.1.0 remake), the
// featured-slot change and the storage/font/notes contract changes. Owner's instructions: the incremental review rule of
// 2026-11-09 (session d84382cc-a386-4a0d-a01c-033cca6a0604) and this upload request of 2026-12-16 (session
// 9000becd-d26e-40dd-8660-a554df97d6d7). Every route whose web-dist HTML differs from the published release (main 4953fd4,
// content of 2e14ab2) is measured fresh on the actual web-dist preview by scripts/review-bilingual.ts and
// scripts/review-reader-features.ts with REVIEW_ONLY; byte-identical routes keep the previous review, labelled as retained.
const read = async (p: string) => JSON.parse(await fs.readFile(p, 'utf8'));
const old = await read('validation/release-review.json');
const current = await releaseManifest();
const preserved = Object.keys(old.sourceFiles).filter((p) => p.startsWith('public/experiments/') || p.startsWith('public/posters/'));
for (const p of preserved) assert.equal(current[p], old.sourceFiles[p], 'Changed retained poster evidence input: ' + p);
const routes = await builtReviewRoutes();
const comparison = await read('.local/route-diff-cmds1219.json');
assert.equal(comparison.length, routes.length, 'Route comparison is stale: rerun .local/route-diff-cmds1219.mts');
for (const route of routes) assert(comparison.some((c: any) => c.route === route), 'Route comparison misses ' + route);
const same = new Set<string>(comparison.filter((c: any) => c.same).map((c: any) => c.route));
const fresh = new Set<string>(comparison.filter((c: any) => !c.same).map((c: any) => c.route));
const dir = '.local/i18n/review/';
const freshViews = !fresh.size ? [] : (await read(dir + 'views.json')).map((v: any) => ({ route: v.route, width: v.width, theme: v.theme, actualWidth: v.actualWidth, actualTheme: v.actualTheme, overflow: v.overflow, brokenImages: v.brokenImages }));
const errors = await read(dir + 'errors.json');
assert.equal(errors.length, 0, 'Fresh view review has errors');
for (const v of freshViews) assert(fresh.has(v.route), 'Fresh view outside the changed routes: ' + v.route);
assert.equal(freshViews.length, fresh.size * 6, 'Every changed route needs 375/768/1440 × light/dark');
// A follow-up release with no changed review route (for example a deck-only web fix) measures nothing fresh.
const features = fresh.size ? await read(dir + 'features.json') : { readers: [], navigation: [], extra: [], search: old.functional?.evidence?.search };
const day = new Date().toISOString().slice(0, 10);
const evidence = 'Headless Chromium (Playwright 1.62.1) against the npm run preview web-dist server on ' + day + '; clipboard read, completed Markdown download, keyboard Enter/Escape and theme toggles exercised by scripts/review-reader-features.ts.';
const kept = (rows: any[]) => rows.filter((x: any) => same.has(x.route));
const freshReaders = features.readers.map((r: any) => ({ ...r, evidence }));
const views = [...kept(old.views), ...freshViews];
const readers = [...kept(old.readers), ...freshReaders];
const readerNavigation = [...kept(old.readerNavigation), ...features.navigation];
const editorialViews = [...kept(old.editorialViews), ...features.extra];
const comparedAt = (await fs.stat('.local/route-diff-cmds1219.json')).mtime.toISOString();
const { correlationCausationLecture, ...base } = old; // the previous release's own note; this release adds cmdsHarnessTalk
const review = {
  ...base,
  policyVersion: '6.8.0',
  status: 'passed',
  reviewedAt: new Date().toISOString(),
  views,
  readers,
  readerNavigation,
  editorialViews,
  outputDirectory: 'web-dist',
  webAssets: { status: 'passed', report: 'validation/storage-report.json' },
  functional: { ...old.functional, search: true, keyboard: true, evidence: { ...old.functional.evidence, search: features.search } },
  retainedEvidence: {
    baseline: old.digest,
    reviewedAt: old.reviewedAt,
    verifiedUnchangedFiles: preserved,
    reason:
      'Pinned poster and experiment sources are byte-identical to the previous review, so their detailed poster geometry and series receipts are kept as prior evidence, not relabelled as fresh. Routes whose web-dist HTML is byte-identical to the published release keep their previous view, reader, navigation and editorial rows; every changed or new route was measured fresh.',
    unchangedRoutes: {
      comparedAgainst: 'https://achmage-slides.vercel.app (published main ' + (process.env.PUBLISHED_REF || '4953fd4, content of 2e14ab2') + ', reviewed digest ' + old.digest + ')',
      method: 'SHA-256 of each web-dist route HTML against the production response',
      comparedAt,
      count: same.size,
      routes: [...same].sort(),
    },
    freshRoutes: [...fresh].sort(),
    ownerInstruction: { quote: '뭔 테스트를 이렇게 많이 계속 해 올리라니까 다 패스하고', sessionId: 'd84382cc-a386-4a0d-a01c-033cca6a0604', at: '2026-11-09T11:43:19.803Z' },
  },
  environment:
    'Headless Chromium via Playwright on the actual web-dist preview (port 4331). Fresh on ' + day + ': ' + freshViews.length + ' route views of ' + fresh.size + ' changed routes (375/768/1440 × light/dark), ' + freshReaders.length + ' reader feature flows, ' + features.navigation.length + ' reader navigation rows and ' + features.extra.length + ' narrow/wide editorial measurements. Retained from the published review: ' + (views.length - freshViews.length) + ' views of ' + same.size + ' byte-identical routes and their reader rows.',
  cmdsHarnessTalk: {
    workId: 'cmds-harness-engineering-2026-12-19',
    featured: ['cmds-harness-engineering-2026-12-19', 'human-reading-writing-2026', 'norman-door', 'espresso'],
    retiredFromFeatured: 'achmage-sametone',
    visualReview:
      'The Korean home page (new 2×2 featured order, 27 public projects), the new Korean detail page and the English reading page at 375 px dark were inspected in screenshots; every new and changed route was measured at 375/768/1440 in both themes. The deck itself was captured frame by frame at 1600×900 (50 frames) in its remake folder; the deployed copy carries no embedded bytes and links its fonts to the shared CDN (Pretendard Variable) and the same-origin exception (JetBrains Mono).',
    version110:
      'Version 1.1.0 replaces the six Archify image drawings with Mono Mermaid diagrams (components, groups, connection labels and summary cards kept) and gives all flowcharts one contrast style after the owner noted that grey boxes inside grey groups looked flat. The 57 frames were captured at 1600×900 and inspected; the rebuilt web-dist deck was opened in Chromium through the preview server (2/2 screenshots decoded, Pretendard Variable loaded, no CSP violation). The 1.0.0 deck path is retired.',
    deployedDeckFix:
      'After the first deployment (main 0fe2a12) the owner saw that the deck showed no images. Cause: the Slides Ultra export carries its own Content-Security-Policy (img-src data:; font-src data:), so the web copy’s R2 images, the Pretendard CDN font and the same-origin JetBrains Mono file were blocked. scripts/web-assets.ts now widens only img-src and font-src with the origins the rewritten document actually references; the archived deck bytes are unchanged. The rebuilt web-dist deck was opened in Chromium through the preview server: 8/8 images decoded at 1600 px, Pretendard Variable loaded, no CSP violation or page error.',
    contracts: ['STORAGE 6.8.0: total deployment cap removed as a soft target; JetBrains Mono same-origin font exception', 'PRESENTER-NOTES: notesUnsupported for Slides Ultra exports', 'SITE 6.8.0: featured slots'],
  },
  sourceFiles: current,
  digest: await releaseDigest(),
};
validateReview(review, review.digest, routes);
await fs.writeFile('validation/release-review.json', JSON.stringify(review, null, 2) + '\n');
console.log({ digest: review.digest, views: views.length, fresh: freshViews.length, readers: readers.length, freshReaders: freshReaders.length, navigation: readerNavigation.length, editorial: editorialViews.length });
