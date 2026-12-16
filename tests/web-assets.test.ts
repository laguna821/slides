import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { Resvg } from '@resvg/resvg-js';
import {
  assetKey,
  cleanJson,
  externalScholarlySources,
  externalStudentKits,
  isRemoved,
  replaceData,
  resolveSvgCssVariables,
  transformText,
  webUrl,
  type Manifest,
} from '../scripts/web-assets';
const png = Buffer.from('fixture');
const m: Manifest = {
  version: 1,
  assets: {
    [assetKey('image/png', png)]: {
      sourceHash: 'fixture',
      sha256: 'fixture',
      bytes: 7,
      mime: 'image/png',
      kind: 'image',
      url: 'https://cdn.example/a.png',
      verifiedAt: 'fixture',
    },
  },
  paths: { '/images/a.png': 'https://cdn.example/a.png' },
};
test('SVG variable aliases, nested fallbacks and fonts become concrete Resvg input', () => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="8" class="pele" ' +
    'style="--_s:var(--pele-surface,var(--missing,#f3f3f3));font:32px sans-serif;font-family:var(--pele-font,sans-serif)">' +
    '<style>.pele{--pele-surface:#eef5fb;--pele-font:TestFont}.accent{fill:var(--missing,var(--pele-accent,#007f86))}</style>' +
    '<rect width="8" height="8" fill="var(--_s)"/><rect x="8" width="8" height="8" class="accent"/></svg>';
  const resolved = resolveSvgCssVariables(svg);
  assert(!resolved.includes('var('));
  assert(resolved.includes('font-family:TestFont'));
  assert(resolved.includes('font-size:32px'));
  assert(resolved.includes('font-size="32px"'));
  const result = new Resvg(resolved, {
    font: { loadSystemFonts: false },
  }).render();
  const pixel = (x: number, y: number) => [
    ...result.pixels.slice(
      (y * result.width + x) * 4,
      (y * result.width + x) * 4 + 4,
    ),
  ];
  assert.deepEqual(pixel(4, 4), [238, 245, 251, 255]);
  assert.deepEqual(pixel(12, 4), [0, 127, 134, 255]);
  const fixedSvg =
    '<svg xmlns="http://www.w3.org/2000/svg"><rect fill="#eef5fb"/></svg>';
  assert.equal(resolveSvgCssVariables(fixedSvg), fixedSvg);
});
test('unregistered embedded assets block publication instead of falling back', () => {
  assert.throws(
    () => replaceData('<img src="data:image/png;base64,bmV3">', m),
    /Unregistered/,
  );
  assert.equal(
    replaceData('data:image/png;base64,' + png.toString('base64'), m),
    'https://cdn.example/a.png',
  );
});
test('relative assets and Markdown become portable without rewriting other origins', () => {
  assert.equal(
    webUrl('../images/a.png', 'decks/index.html', m),
    'https://cdn.example/a.png',
  );
  assert.equal(
    webUrl('https://other.example/images/a.png', 'index.html', m),
    'https://other.example/images/a.png',
  );
  const result = transformText(
    '<img src="../images/a.png"><a href="slides.pdf?v=1">PDF</a><script>const n=1;</script>',
    'decks/index.html',
    m,
  );
  assert(result.includes('https://cdn.example/a.png'));
  assert(!result.includes('slides.pdf'));
  assert(result.includes('const n=1;'));
  assert.equal(
    transformText(
      '![figure](https://achmage-slides.vercel.app/images/a.png)',
      'read.md',
      m,
    ),
    '![figure](https://cdn.example/a.png)',
  );
});
test('PDF metadata and archived downloads do not leak into public catalogues', () => {
  const result = cleanJson({
    readingPdf: { url: '/read.pdf' },
    artifacts: [
      { type: 'pdf', url: '/a.pdf' },
      ...[...externalScholarlySources].map((url) => ({ type: 'pdf', url })),
      { type: 'html', url: '/a.html' },
    ],
    files: { '/a.zip': 'hash', '/a.html': 'hash' },
  });
  assert.deepEqual(result, {
    artifacts: [{ type: 'html', url: '/a.html' }],
    files: { '/a.html': 'hash' },
  });
});
test('the two original scholarly PDF citations survive HTML source bars and source dialogs', () => {
  const urls = [
    'https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf',
    'https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf',
  ];
  assert.deepEqual([...externalScholarlySources], urls);
  const sources = {
    'asa.statement': { url: urls[0] },
    'collier.paper': { url: urls[1] },
  };
  const links = urls
    .map(
      (url, i) =>
        `<a href="${url}" target="_blank" rel="noopener">Source ${i + 1}</a>`,
    )
    .join('');
  const result = transformText(
    `<section class="slide"><footer class="slide-sources">${links}</footer></section>` +
      `<dialog id="lesson-sources-dialog">${links}</dialog>` +
      `<script id="lesson-data" type="application/json">${JSON.stringify({ sources })}</script>`,
    'decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html',
    m,
  );
  const $ = load(result);
  for (const selector of ['.slide-sources a', '#lesson-sources-dialog a']) {
    assert.deepEqual(
      $(selector)
        .map((_, e) => $(e).attr('href'))
        .get(),
      urls,
    );
    assert.equal($(selector).length, 2);
    assert(
      $(selector)
        .toArray()
        .every((e) => $(e).attr('target') === '_blank'),
    );
  }
  assert.deepEqual(JSON.parse($('#lesson-data').text()), { sources });
});
test('PDF and ZIP removal remains in force outside the four exact external links', () => {
  const source = [...externalScholarlySources][0];
  const removed = [
    'p-valuestatement.pdf',
    '/asa/files/pdfs/p-valuestatement.pdf',
    'https://achmage-slides.vercel.app/asa/files/pdfs/p-valuestatement.pdf',
    '/decks/example/reading.pdf?v=1#page=2',
    '../slides.PDF',
    '/downloads/lesson.zip',
    'archive.ZIP?download=1',
    'https://www.amstat.org/asa/files/pdfs/another-paper.pdf',
    'https://other.example/p-valuestatement.pdf',
    source + '?download=1',
    source + '#page=1',
    source.replace('https:', 'http:'),
    [...externalStudentKits][0] + '?download=1',
  ];
  for (const url of removed) assert.equal(isRemoved(url), true, url);
  for (const url of [...externalScholarlySources, ...externalStudentKits]) {
    assert.equal(isRemoved(url), false, url);
  }
  const html =
    removed.map((url) => `<a href="${url}">Download</a>`).join('') +
    [...externalStudentKits]
      .map((url) => `<a class="student-kit" href="${url}">Student kit</a>`)
      .join('');
  const $ = load(transformText(html, 'index.html', m));
  assert.equal($('a').length, 2);
  assert.deepEqual(
    $('a')
      .map((_, e) => $(e).attr('href'))
      .get(),
    [...externalStudentKits],
  );
});
test('unrelated JSON text and arrays remain intact', () => {
  const data = {
    body: 'Read appendix.pdf',
    answer: 'example.zip',
    items: ['one.pdf', 'two.zip'],
    pdf: { explanation: 'Keep this domain object' },
    nested: { caption: 'figure.pdf' },
  };
  assert.deepEqual(cleanJson(data), data);
});
test('a deck policy that allowed only embedded bytes admits exactly the rewritten asset origins', async () => {
  const { widenCspForSharedAssets } = await import('../scripts/web-assets');
  const csp = (h: string) => /content="([^"]*)"/.exec(/<meta[^>]*Content-Security-Policy[^>]*>/.exec(h)![0])![1];
  const html = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; font-src data:; script-src \'unsafe-inline\'">' +
    '<style>@font-face{src:url(/fonts/exceptions/x.woff2)}@font-face{src:url(https://fonts.example.org/a.woff2)}.s{--plate:url("https://pub-x.r2.dev/p.webp")}</style>' +
    '<img src="https://pub-x.r2.dev/a.png"><img src="data:image/png;base64,AA==">';
  const out = widenCspForSharedAssets(html, 'decks/d/index.html');
  assert.equal(csp(out), "default-src 'none'; img-src data: https://pub-x.r2.dev; font-src data: 'self' https://fonts.example.org; script-src 'unsafe-inline'");
  assert.equal(out.replace(/<meta[^>]*>/, ''), html.replace(/<meta[^>]*>/, ''));
  assert.equal(widenCspForSharedAssets(out, 'decks/d/index.html'), out);
  const plain = '<p><img src="https://pub-x.r2.dev/a.png"></p>';
  assert.equal(widenCspForSharedAssets(plain), plain);
});
