import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
export const manifestPath = 'content/web-assets.json';
export const siteOrigin = 'https://achmage-slides.vercel.app';
export const sha = (b: Buffer | string) =>
  createHash('sha256').update(b).digest('hex');
export const dataPattern = () =>
  /data:((?:image|font|application)\/[\w.+-]+)(?:;charset=[\w-]+)?;base64,([A-Za-z0-9+/=\r\n]+)/g;
export const svgDataPattern = () => /(["'])data:image\/svg\+xml,(.*?)\1/gs;
export const isMedia = (p: string) =>
  /\.(?:png|jpe?g|webp|gif|avif|svg)$/i.test(p);
export const isBrandAsset = (p: string) =>
  /^brand\/(?:favicon|achmage-(?:wordmark|symbol)(?:-reversed|-mono)?|ach-frame(?:-reversed|-mono)?)\.svg$/.test(
    p,
  );
// Only these two explicit student-kit ZIP URLs may link outside the deployment.
export const externalStudentKits = new Set([
  'https://github.com/laguna821/slides/releases/download/socratic-advisor-0.1.0/Achmage-Socratic-Advisor-0.1.0-skill.zip',
  'https://github.com/laguna821/slides/releases/download/socratic-advisor-0.1.0/Achmage-Socrates-student-vault-0.1.0.zip',
]);
// Preserve the lesson's original scholarly citations, not PDF deployment files.
// Match the complete URLs: this does not allow a host, path prefix, or query variant.
export const externalScholarlySources = new Set([
  'https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf',
  'https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf',
]);
export const isRemoved = (p: string) =>
  !externalStudentKits.has(p) &&
  !externalScholarlySources.has(p) &&
  /\.(?:pdf|zip)(?:[?#].*)?$/i.test(p);
export const isText = (p: string) =>
  /\.(?:html|css|js|mjs|svg|json|md|txt|xml)$/i.test(p);

/** Resolve standalone SVG root variables before Resvg, which does not evaluate them.
 * The source is never rewritten. Reject scoped overrides instead of guessing their cascade.
 */
export function resolveSvgCssVariables(svg: string): string {
  if (!/var\(\s*--/.test(svg)) return svg;
  const $ = load(svg, { xml: true });
  const root = $('svg').first();
  if (!root.length) throw Error('CSS variable input has no SVG root');
  const variables = new Map<string, string>();
  const declarations = (style: string) =>
    [...style.matchAll(/(?:^|;)\s*(--[\w-]+)\s*:\s*([^;]+)/g)].map(
      (match) => [match[1], match[2].trim()] as const,
    );
  $('style').each((_, element) => {
    for (const rule of $(element)
      .text()
      .matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const values = declarations(rule[2]);
      if (!values.length) continue;
      const selector = rule[1].trim();
      if (
        !root.is(selector) ||
        $(selector)
          .toArray()
          .some((e) => e !== root[0])
      )
        throw Error(
          'Scoped SVG CSS variables require explicit resolution: ' + selector,
        );
      for (const [name, value] of values) {
        if (variables.has(name) && variables.get(name) !== value)
          throw Error('Conflicting SVG root variable declarations: ' + name);
        if (/!important\s*$/i.test(value))
          throw Error(
            'Important SVG root variables require explicit resolution: ' + name,
          );
        variables.set(name, value);
      }
    }
  });
  $('[style]').each((_, element) => {
    const values = declarations($(element).attr('style') || '');
    if (values.length && element !== root[0])
      throw Error('Scoped inline SVG variables require explicit resolution');
    for (const [name, value] of values) variables.set(name, value);
  });
  function resolve(value: string, stack: string[] = []): string {
    let result = '',
      cursor = 0;
    const pattern = /var\(\s*(--[\w-]+)\s*/g;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(value))) {
      const start = match.index,
        name = match[1];
      let end = pattern.lastIndex,
        depth = 1,
        quote = '';
      for (; end < value.length && depth; end++) {
        const char = value[end];
        if (quote) {
          if (char === '\\') end++;
          else if (char === quote) quote = '';
        } else if (char === '"' || char === "'") quote = char;
        else if (char === '(') depth++;
        else if (char === ')') depth--;
      }
      if (depth) throw Error('Unclosed SVG CSS variable: ' + name);
      const suffix = value.slice(pattern.lastIndex, end - 1).trim();
      if (suffix && !suffix.startsWith(','))
        throw Error('Invalid SVG CSS variable: ' + name);
      if (stack.includes(name)) throw Error('Cyclic SVG CSS variable: ' + name);
      const replacement =
        variables.get(name) ??
        (suffix.startsWith(',') ? suffix.slice(1).trim() : undefined);
      if (replacement === undefined)
        throw Error('Unresolved SVG CSS variable: ' + name);
      result +=
        value.slice(cursor, start) + resolve(replacement, [...stack, name]);
      cursor = end;
      pattern.lastIndex = end;
    }
    return result + value.slice(cursor);
  }
  // Pele uses this static shorthand on the SVG root. Resvg needs its size and
  // family as longhands; preserve declaration order so later family overrides win.
  const resolveStyle = (style: string) =>
    resolve(style).replace(
      /(^|[;{])\s*font\s*:\s*(\d*\.?\d+(?:px|pt|em|rem|%))\s+([^;{}]+)/g,
      (_, prefix, size, family) =>
        prefix + 'font-size:' + size + ';font-family:' + family,
    );
  $('*').each((_, element) => {
    if (!('attribs' in element)) return;
    for (const [name, value] of Object.entries(element.attribs || {})) {
      if (name === 'style') {
        const style = resolveStyle(value);
        $(element).attr(name, style);
        // Resvg does not inherit root CSS font sizing reliably. Mirror the same
        // inline values as SVG attributes; explicit child sizes still take precedence.
        const fonts = new Map<string, { value: string; important: boolean }>();
        for (const match of style.matchAll(
          /(?:^|;)\s*(font-size|font-family)\s*:\s*([^;]+)/g,
        )) {
          const important = /!important\s*$/i.test(match[2]);
          if (!fonts.get(match[1])?.important || important)
            fonts.set(match[1], {
              value: match[2].replace(/!important\s*$/i, '').trim(),
              important,
            });
        }
        for (const [property, font] of fonts)
          $(element).attr(property, font.value);
      } else if (/var\(\s*--/.test(value))
        $(element).attr(name, resolve(value));
    }
    if (element.tagName === 'style')
      $(element).text(resolveStyle($(element).text()));
  });
  return $.xml();
}
export type Asset = {
  sourceHash: string;
  sha256: string;
  url: string;
  /** Repository-relative archive; never derived from a public CDN URL. */
  sourcePath?: string;
  bytes: number;
  mime: string;
  kind: 'image' | 'font';
  verifiedAt: string;
  conversion?: string;
};
export type Manifest = {
  version: 1;
  assets: Record<string, Asset>;
  paths: Record<string, string>;
};
export async function readManifest(): Promise<Manifest> {
  try {
    return JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  } catch (e: any) {
    if (e.code === 'ENOENT') return { version: 1, assets: {}, paths: {} };
    throw e;
  }
}
export async function files(root: string): Promise<string[]> {
  return (await fs.readdir(root, { recursive: true }))
    .filter((f) => !f.split(/[\\/]/).includes('.git'))
    .map((f) => f.replaceAll('\\', '/'))
    .sort()
    .filter((f) => !f.endsWith('/'));
}
export async function regularFiles(root: string) {
  const result = [];
  for (const f of await files(root))
    if ((await fs.stat(path.join(root, f))).isFile()) result.push(f);
  return result;
}
export function assetKey(mime: string, bytes: Buffer) {
  return mime.toLowerCase() + ':' + sha(bytes);
}
export function webUrl(url: string, file: string, manifest: Manifest): string {
  if (!url || url.startsWith('#') || url.startsWith('data:')) return url;
  let u: URL;
  try {
    u = new URL(url, new URL('/' + file, siteOrigin));
  } catch {
    return url;
  }
  if (u.origin !== siteOrigin) return url;
  const mapped = manifest.paths[decodeURIComponent(u.pathname)];
  return mapped ? mapped + u.search + u.hash : url;
}
export function replaceData(text: string, manifest: Manifest) {
  return text.replace(dataPattern(), (_all, mime, data) => {
    if (mime === 'application/pdf') return '';
    const asset = manifest.assets[assetKey(mime, Buffer.from(data, 'base64'))];
    if (!asset)
      throw Error('Unregistered embedded asset; run assets:sync: ' + mime);
    return asset.url;
  });
}
export function cleanJson(value: any, context = ''): any {
  if (Array.isArray(value))
    return value
      .filter(
        (v) =>
          !(
            context === 'artifacts' &&
            v &&
            typeof v === 'object' &&
            (v.type === 'pdf' ||
              (typeof v.url === 'string' && isRemoved(v.url)))
          ),
      )
      .map((v) => cleanJson(v, context));
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value)
        .filter(
          ([k, v]) =>
            !(k === 'readingPdf' && v && typeof v === 'object') &&
            !(k === 'pdf' && typeof v === 'string' && isRemoved(v)) &&
            !(context === 'files' && isRemoved(k)),
        )
        .map(([k, v]) => [k, cleanJson(v, k)]),
    );
  return value;
}
export function transformText(text: string, file: string, manifest: Manifest) {
  let result = replaceData(text, manifest).replace(
    svgDataPattern(),
    (_all, q, data) => {
      const a =
        manifest.assets[
          assetKey('image/svg+xml', Buffer.from(decodeURIComponent(data)))
        ];
      if (!a) throw Error('Unregistered encoded SVG; run assets:sync');
      return q + a.url + q;
    },
  );
  // Absolute site URLs and root-relative references, including JSON/Markdown.
  for (const [source, target] of Object.entries(manifest.paths).sort(
    (a, b) => b[0].length - a[0].length,
  )) {
    result = result.split(siteOrigin + source).join(target);
    result = result.replace(
      new RegExp(
        '(?<![A-Za-z0-9:/.-])' +
          source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
          '(?=[?\\#"\'\\s)<>`]|$)',
        'g',
      ),
      () => target,
    );
  }
  if (file.endsWith('.json'))
    return JSON.stringify(cleanJson(JSON.parse(result)));
  if (file.endsWith('.md')) {
    result = result.replace(
      /(!?\[[^\]\n]*\]\()([^\s)]+)([^)]*\))/g,
      (_, before, url, after) => before + webUrl(url, file, manifest) + after,
    );
    result = result.replace(
      /^(\s*\[[^\]\n]+\]:\s*)(\S+)/gm,
      (_, before, url) => before + webUrl(url, file, manifest),
    );
  }
  if (file.endsWith('.html')) {
    const $ = load(result);
    $('a[href]').each((_, e) => {
      if (isRemoved($(e).attr('href')!)) $(e).remove();
    });
    $('[data-reader-print],[data-download-pdf],[data-reading-pdf]').remove();
    $('.tools small').each((_, e) => {
      if (/PDF/.test($(e).text())) $(e).remove();
    });
    $('[src],[href],[poster],[data-src]').each((_, e) => {
      for (const attr of ['src', 'href', 'poster', 'data-src']) {
        const v = $(e).attr(attr);
        if (v) $(e).attr(attr, webUrl(v, file, manifest));
      }
    });
    $('[srcset]').each((_, e) => {
      $(e).attr(
        'srcset',
        $(e)
          .attr('srcset')!
          .split(',')
          .map((s) => {
            const [url, ...rest] = s.trim().split(/\s+/);
            return [webUrl(url, file, manifest), ...rest].join(' ');
          })
          .join(', '),
      );
    });
    result = $.html();
  }
  // CSS URLs can be relative to an HTML or CSS file.
  result = result.replace(
    /url\(\s*(["']?)([^)'"\s]+)\1\s*\)/g,
    (_, q, url) => 'url(' + q + webUrl(url, file, manifest) + q + ')',
  );
  if (file.endsWith('.html')) result = widenCspForSharedAssets(result, file);
  return result;
}
/**
 * A standalone deck may carry its own Content-Security-Policy that only allows embedded bytes
 * (Slides Ultra 1920: `img-src data:; font-src data:`). After the web build replaces those bytes
 * with verified R2, font-CDN or same-origin URLs, the policy must admit exactly the origins the
 * document now references, or the browser blocks every image and font. Only img-src and font-src
 * are widened, only with origins actually used by <img>/srcset and CSS url(); nothing else changes.
 */
export function widenCspForSharedAssets(html: string, file = 'index.html') {
  const meta = /<meta\b[^>]*http-equiv=(["'])Content-Security-Policy\1[^>]*>/i.exec(html);
  if (!meta) return html;
  const quoted = /\scontent=(?:"([^"]*)"|'([^']*)')/i.exec(meta[0]);
  if (!quoted) return html;
  const quote = quoted[1] !== undefined ? '"' : "'";
  const content = [quoted[0], quote, quoted[1] ?? quoted[2]] as const;
  const base = new URL('/' + file, siteOrigin);
  const origin = (value: string) => {
    if (/^(?:data:|blob:|#)/i.test(value)) return null;
    try {
      const u = new URL(value, base);
      if (u.protocol !== 'https:' && u.origin !== siteOrigin) return null;
      return u.origin === siteOrigin ? "'self'" : u.origin;
    } catch {
      return null;
    }
  };
  const images = new Set<string>(), fonts = new Set<string>();
  for (const m of html.matchAll(/<img\b[^>]*?\ssrc=(["'])([^"']+)\1/gi)) { const o = origin(m[2]); if (o) images.add(o); }
  for (const m of html.matchAll(/\ssrcset=(["'])([^"']+)\1/gi))
    for (const part of m[2].split(',')) { const o = origin(part.trim().split(/\s+/)[0] || ''); if (o) images.add(o); }
  for (const m of html.matchAll(/url\(\s*(["']?)([^)'"\s]+)\1\s*\)/g)) {
    const o = origin(m[2]);
    if (o) (/\.(?:woff2?|ttf|otf)(?:[?#]|$)/i.test(m[2]) ? fonts : images).add(o);
  }
  const directives = content[2].split(';').map((d) => d.trim()).filter(Boolean).map((d) => d.split(/\s+/));
  const find = (name: string) => directives.find((d) => d[0].toLowerCase() === name);
  const fallback = find('default-src');
  const widen = (name: string, origins: Set<string>) => {
    if (!origins.size) return;
    let d = find(name);
    if (!d) {
      if (!fallback) return;
      d = [name, ...fallback.slice(1).filter((v) => v !== "'none'")];
      directives.push(d);
    }
    if (d.length === 2 && d[1] === "'none'") d.pop();
    for (const o of [...origins].sort()) if (!d.includes(o)) d.push(o);
  };
  widen('img-src', images);
  widen('font-src', fonts);
  const policy = directives.map((d) => d.join(' ')).join('; ');
  if (policy === content[2]) return html;
  return html.replace(meta[0], meta[0].replace(content[0], ' content=' + content[1] + policy + content[1]));
}
