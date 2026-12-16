import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import { verifyReaderExportFiles } from './reader-exports';
import {policy} from '../src/lib/policy';
import {readFontRegistry,validateFontManifest,checkFontReceipt,fontExceptions,validateFontExceptions} from './font-cdn';
import {readCollection,validateCollection,collectionRewrites} from './pele-collection';
import {
  isBrandAsset,
  isMedia,
  isRemoved,
  isText,
  readManifest,
  replaceData,
  regularFiles,
  siteOrigin,
  dataPattern,
  transformText,
  sha,
} from './web-assets';
export async function verifyWebOutput(root = 'web-dist', sourceRoot = 'dist') {
  const manifest = await readManifest();
  const fontRegistry=await readFontRegistry();
  validateFontManifest(manifest,fontRegistry);await checkFontReceipt(fontRegistry);
  const fontUrls=new Set(Object.values(fontRegistry.fonts).map(f=>fontRegistry.origin+f.path));
  await validateFontExceptions();
  for(const e of fontExceptions)fontUrls.add(new URL(e.path,siteOrigin).href);
  const checkFont=(value:string,file:string)=>{const u=new URL(value,new URL('/'+file,siteOrigin));u.search='';u.hash='';assert(fontUrls.has(u.href),'Unregistered font URL in '+file+': '+value);};
  const collection=await readCollection();validateCollection(collection);
  for(const file of collection.files.filter(f=>f.mime.startsWith('font/')))assert(manifest.paths[file.path]===fontRegistry.origin+fontRegistry.fonts[file.sha256]?.path,'Collection font must share the verified public URL');
  const rewrites=JSON.parse(await fs.readFile('vercel.json','utf8')).rewrites||[];
  assert.deepEqual(rewrites,collectionRewrites(collection),'Collection rewrites must match verified assets');
  const redirects=JSON.parse(await fs.readFile('vercel.json','utf8')).redirects||[];
  const list = await regularFiles(root);
  let bytes = 0,
    maxHtmlBytes = 0,
    htmlCount = 0;
  const imageUrls = new Set(
    Object.values(manifest.assets)
      .filter((a) => a.kind === 'image')
      .map((a) => a.url),
  );
  const allowedExternalImages = new Set([
    'https://labs.cmdspace.work/assets/cmds-logo-round.png',
  ]);
  const checkMedia = (value: string, file: string) => {
    const url = new URL(value, new URL('/' + file, siteOrigin));
    if (url.protocol !== 'https:' && url.origin !== siteOrigin)
      throw Error('Unsupported media protocol: ' + file);
    if (url.origin === siteOrigin) {
      assert(
        isBrandAsset(decodeURIComponent(url.pathname).slice(1)),
        'Unregistered local image: ' + value + ' in ' + file,
      );
      return;
    }
    url.hash = '';
    url.search = '';
    assert(
      imageUrls.has(url.href) || allowedExternalImages.has(url.href),
      'Unregistered remote image: ' + value + ' in ' + file,
    );
  };
  for (const file of list) {
    const exceptionFont=fontExceptions.find(e=>e.path==='/'+file);
    if(exceptionFont){
      const fontBytes=await fs.readFile(path.join(root,file));
      assert(sha(fontBytes)===exceptionFont.sha256,'Font exception bytes changed in deployment: '+file);
    } else assert(!/\.(woff2?|ttf|otf)$/i.test(file),'Font binary in Vercel deployment: '+file);
    assert(!isRemoved(file), 'PDF/ZIP in deployment: ' + file);
    assert(
      !isMedia(file) || isBrandAsset(file),
      'Local content media in deployment: ' + file,
    );
    const b = await fs.readFile(path.join(root, file));
    bytes += b.length;
    if (!isText(file)) continue;
    const text = b.toString();
    for(const m of text.matchAll(/url\(\s*["']?([^)'"\s]+)/g))if(/\.(woff2?|ttf|otf)(?:[?#]|$)/i.test(m[1]))checkFont(m[1],file);
    assert(
      // The preserved Pele SVG export builds a data URI at runtime; it contains
      // no embedded payload in the deployment. Actual binary payloads still fail.
      file==='pele/app.mjs' ? ![...text.matchAll(dataPattern())].length : !/data:(?:image|font|application\/(?:font|x-font|pdf))/i.test(text),
      'Embedded asset in ' + file,
    );
    for (const m of text.matchAll(/https?:[^\s"'<>\\)]+/g))
      if (/\.(?:png|jpe?g|webp|gif|avif|svg)(?:[?#]|$)/i.test(m[0]))
        checkMedia(m[0], file);
      else if(/\.(?:woff2?|ttf|otf)(?:[?#]|$)/i.test(m[0]))checkFont(m[0],file);
    for (const m of text.matchAll(/url\(\s*["']?([^)'"\s]+)/g))
      if (isMedia(m[1].split(/[?#]/)[0])) checkMedia(m[1], file);
    if (!file.endsWith('.html')) continue;
    htmlCount++;
    maxHtmlBytes = Math.max(maxHtmlBytes, b.length);
    assert(b.length <= policy.storage.maxHtmlBytes, 'HTML exceeds '+(policy.storage.maxHtmlBytes/1048576)+' MiB: ' + file);
    const $ = load(text);
    for(const e of $('link[as="font"]').toArray())checkFont($(e).attr('href')!,file);
    const source = await fs.readFile(path.join(sourceRoot, file), 'utf8');
    // Embedded binary image/font payloads are not DOM text or anchors. Resolve
    // them through the verified manifest before parsing the archival source.
    // Raw source hashes remain independently preserved by build-web proofs.
    const original = load(replaceData(source, manifest));
    if (original('#lesson-data').length)
      assert.deepEqual(
        JSON.parse($('#lesson-data').text()),
        JSON.parse(original('#lesson-data').text()),
        'Interactive lesson data changed: ' + file,
      );
    if (original('#reader-exports').length || $('#reader-exports').length || $('[data-copy-reader]').length)
      await verifyReaderExportFiles(text, transformText(source, file, manifest), file, async (url) => {
        const target = path.resolve(root, '.' + url);
        assert(target.startsWith(path.resolve(root) + path.sep), 'Reader export outside output: ' + file);
        return fs.readFile(target, 'utf8');
      });
    for (const e of $('img[src],picture source[src],video[poster]').toArray())
      checkMedia($(e).attr('src') || $(e).attr('poster')!, file);
    for (const e of $('[srcset]').toArray())
      for (const item of $(e).attr('srcset')!.split(','))
        checkMedia(item.trim().split(/\s+/)[0], file);
    for (const doc of [original, $]) {
      doc('a[href]').each((_, e) => {
        if (isRemoved(doc(e).attr('href')!)) doc(e).remove();
      });
      doc(
        '[data-reader-print],[data-download-pdf],[data-reading-pdf]',
      ).remove();
      doc('.tools small').each((_, e) => {
        if (/PDF/.test(doc(e).text())) doc(e).remove();
      });
    }
    // Publishing changes asset addresses, not the text, slide order, or locked notes.
    if (original('#speaker-notes-enc').length) {
      assert.equal(
        $('#speaker-notes-enc').length,
        original('#speaker-notes-enc').length,
        'Lost notes envelope: ' + file,
      );
      assert.equal(
        $('#speaker-notes-enc').html(),
        original('#speaker-notes-enc').html(),
        'Encrypted notes changed: ' + file,
      );
    }
    const visible = (doc: ReturnType<typeof load>) => {
      const clone = load(doc.html());
      clone('script,style').remove();
      return clone('body').text().replace(/\s+/g, ' ').trim();
    };
    assert.equal(
      visible($),
      visible(original),
      'Published text changed: ' + file,
    );
    const outputIds = new Set(
      $('[id]')
        .toArray()
        .map((n) => $(n).attr('id')),
    );
    for (const e of original('[id]').toArray())
      assert(outputIds.has(original(e).attr('id')), 'Lost anchor in ' + file);
    for (const e of $('[src],[href],[poster]').toArray())
      for (const attr of ['src', 'href', 'poster']) {
        const s = $(e).attr(attr);
        if (
          !s ||
          s.startsWith('#') ||
          /^(?:mailto|tel|javascript|data):/.test(s)
        )
          continue;
        assert(!isRemoved(s), 'PDF/ZIP link in ' + file + ': ' + s);
        let u: URL;
        try {
          u = new URL(s, new URL('/' + file, siteOrigin));
        } catch {
          throw Error('Invalid asset URL in ' + file);
        }
        if (u.origin !== siteOrigin) continue;
        let rel = decodeURIComponent(u.pathname);
        if (manifest.paths[rel]) continue;
        if(rewrites.some((r:any)=>r.source===rel))continue;
        const alias=redirects.find((r:any)=>r.source===rel);
        if(alias){const destination=new URL(alias.destination,siteOrigin);if(destination.origin!==siteOrigin)continue;rel=decodeURIComponent(destination.pathname);}
        const target = path.resolve(
          root,
          '.' + rel + (rel.endsWith('/') ? 'index.html' : ''),
        );
        assert(
          target.startsWith(path.resolve(root) + path.sep),
          'Outside output path',
        );
        await fs.access(target).catch(() => {
          throw Error('Broken deployed link: ' + s + ' in ' + file);
        });
      }
  }
  // Site policy 6.8.0: the former 24 MiB total was a soft quota target, not a hard cap (owner, 2026-12-16).
  // A total is enforced only if one is configured again; per-HTML size and R2-only media still apply.
  const maxBytes=(policy.storage as {maxBytes?:number}).maxBytes;
  if(typeof maxBytes==='number')assert(bytes <= maxBytes, 'Deployment exceeds '+(maxBytes/1048576)+' MiB');
  return {
    version: 1,
    bytes,
    htmlCount,
    maxHtmlBytes,
    pdfFiles: 0,
    zipFiles: 0,
    embeddedAssets: 0,
    localContentImages: 0,
  };
}
if (process.argv[1]?.replaceAll('\\', '/').endsWith('/verify-web-output.ts'))
  console.log(await verifyWebOutput());
