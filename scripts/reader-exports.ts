import assert from 'node:assert/strict';
import { load } from 'cheerio';

export function externalizeReaderExports(html: string): string {
  if (!html.includes('reader-exports')) return html;
  const $ = load(html);
  const marker = $('#reader-exports');
  if (!marker.length) return html;
  assert.equal(marker.length, 1, 'Duplicate reader export payload');
  const payload = JSON.parse(marker.text());
  for (const kind of ['text', 'markdown']) {
    assert.equal(
      typeof payload[kind],
      'string',
      'Missing reader export: ' + kind,
    );
    const url = $('[data-copy-reader="' + kind + '"]').attr('data-url');
    assert(
      url?.startsWith('/') && !url.startsWith('//'),
      'Missing local reader export URL',
    );
  }
  // Preserve the ID and existing download references; remove only duplicated JSON.
  marker.empty().attr('data-storage', 'external');
  return $.html();
}

export async function verifyReaderExportFiles(
  html: string,
  referenceHtml: string,
  file: string,
  readExportFile: (url: string) => Promise<string>,
) {
  const output = load(html),
    original = load(referenceHtml);
  const sourceMarker = original('#reader-exports');
  const marker = output('#reader-exports');
  if (
    !sourceMarker.length &&
    !marker.length &&
    !output('[data-copy-reader]').length
  )
    return;
  assert.equal(
    sourceMarker.length,
    1,
    'Missing reference reader export: ' + file,
  );
  assert.equal(marker.length, 1, 'Lost reader export marker: ' + file);
  const sourcePayload = JSON.parse(sourceMarker.text());
  const inline = marker.text().trim();
  const payload = inline ? JSON.parse(inline) : null;
  if (!payload)
    assert.equal(
      marker.attr('data-storage'),
      'external',
      'Missing reader export storage mode: ' + file,
    );
  for (const kind of ['text', 'markdown']) {
    const selector = '[data-copy-reader="' + kind + '"]';
    assert.equal(
      output(selector).length,
      1,
      'Missing reader copy button: ' + file + '/' + kind,
    );
    const url = output(selector).attr('data-url');
    assert(
      url?.startsWith('/') && !url.startsWith('//'),
      'Missing local reader export URL: ' + file,
    );
    assert.equal(
      url,
      original(selector).attr('data-url'),
      'Reader download URL changed: ' + file + '/' + kind,
    );
    const expected = await readExportFile(url!);
    assert.equal(
      typeof sourcePayload[kind],
      'string',
      'Missing reference reader text: ' + file + '/' + kind,
    );
    assert.equal(
      sourcePayload[kind].replaceAll('\r\n', '\n'),
      expected.replaceAll('\r\n', '\n'),
      'Reader copy/download mismatch: ' + file + '/' + kind,
    );
    if (payload) {
      assert.equal(
        typeof payload[kind],
        'string',
        'Missing inline reader text: ' + file + '/' + kind,
      );
      assert.equal(
        payload[kind].replaceAll('\r\n', '\n'),
        expected.replaceAll('\r\n', '\n'),
        'Inline reader copy/download mismatch: ' + file + '/' + kind,
      );
    }
  }
}
