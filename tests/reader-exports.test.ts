import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { createReaderExportLoader } from '../src/lib/reader-exports';
import {
  externalizeReaderExports,
  verifyReaderExportFiles,
} from '../scripts/reader-exports';

const payload = {
  text: '상관과 인과\n첫 문단 — 값 72.4\n둘째 문단\n',
  markdown:
    '# 상관과 인과\n\n첫 문단 — 값 **72.4**\n\n[출처](https://example.org/paper)\n',
};
const urls = {
  text: '/talks/example/read.txt',
  markdown: '/talks/example/read.md',
};
const source =
  '<main id="reader-body"><h1 id="첫-문단">상관과 인과</h1><p>첫 문단 — 값 72.4</p></main>' +
  `<button data-copy-reader="text" data-url="${urls.text}">본문 복사</button>` +
  `<button data-copy-reader="markdown" data-url="${urls.markdown}">Markdown 복사</button>` +
  `<a href="${urls.markdown}" download="example.md">Markdown 저장</a>` +
  '<a href="#첫-문단">목차</a>' +
  `<script id="reader-exports" type="application/json">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`;
const readFile = async (url: string) => {
  if (url === urls.text) return payload.text;
  if (url === urls.markdown) return payload.markdown;
  throw Error('Missing fixture export');
};

test('deployment removes duplicate JSON while preserving text, anchors, URLs and both download contents', async () => {
  const web = externalizeReaderExports(source);
  const original = load(source),
    output = load(web);
  assert.equal(output('#reader-exports').text(), '');
  assert.equal(output('#reader-exports').attr('data-storage'), 'external');
  assert.equal(output('#reader-body').html(), original('#reader-body').html());
  assert.deepEqual(
    output('[id]')
      .map((_, e) => output(e).attr('id'))
      .get(),
    original('[id]')
      .map((_, e) => original(e).attr('id'))
      .get(),
  );
  assert.deepEqual(
    output('a')
      .map((_, e) => output(e).attr('href'))
      .get(),
    original('a')
      .map((_, e) => original(e).attr('href'))
      .get(),
  );
  assert.equal(output('a[download]').attr('download'), 'example.md');
  assert.deepEqual(JSON.parse(original('#reader-exports').text()), payload);
  await verifyReaderExportFiles(web, source, 'read/index.html', readFile);
  await verifyReaderExportFiles(source, source, 'read/index.html', readFile);
  await assert.rejects(
    verifyReaderExportFiles(
      web,
      source,
      'read/index.html',
      async () => 'changed text',
    ),
    /copy\/download mismatch/,
  );
  await assert.rejects(
    verifyReaderExportFiles(
      web.replace(urls.text, '/other.txt'),
      source,
      'read/index.html',
      readFile,
    ),
    /download URL changed/,
  );
  await assert.rejects(
    verifyReaderExportFiles(
      web.replace('id="reader-exports"', 'id="removed"'),
      source,
      'read/index.html',
      readFile,
    ),
    /Lost reader export marker/,
  );
});

test('archival inline exports still copy without a network request', async () => {
  const fetcher: typeof fetch = async () => {
    throw Error('Must not fetch an inline export');
  };
  const read = createReaderExportLoader(JSON.stringify(payload), fetcher);
  assert.equal(await read('text'), payload.text);
  assert.equal(await read('markdown'), payload.markdown);
});

test('external copy loads exact files once and reuses them after the page loses its connection', async () => {
  let online = true,
    calls = 0;
  const fetcher: typeof fetch = async (url) => {
    calls++;
    if (!online) throw Error('Offline');
    return new Response(await readFile(String(url)), {
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  };
  const read = createReaderExportLoader('', fetcher);
  await Promise.all([read('text', urls.text), read('markdown', urls.markdown)]);
  online = false;
  assert.equal(await read('text', urls.text), payload.text);
  assert.equal(await read('markdown', urls.markdown), payload.markdown);
  assert.equal(calls, 2);
});

test('failed loads remain retryable and an HTML error page is never copied as the reading', async () => {
  let attempt = 0;
  const fetcher: typeof fetch = async () => {
    attempt++;
    if (attempt === 1) return new Response('Unavailable', { status: 503 });
    if (attempt === 2)
      return new Response('<html>Not found</html>', {
        headers: { 'content-type': 'text/html' },
      });
    return new Response(payload.text, {
      headers: { 'content-type': 'text/plain' },
    });
  };
  const read = createReaderExportLoader('', fetcher);
  await assert.rejects(read('text', urls.text), /HTTP 503/);
  await assert.rejects(read('text', urls.text), /HTML error page/);
  assert.equal(await read('text', urls.text), payload.text);
  assert.equal(attempt, 3);
});
