import { transformSync } from 'esbuild';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const fileName = 'decks/cmds-harness-engineering-2026-12-19/v1.1.0/index.html';
const original = 'd51c14da56845763739a5f444b31fa7e60ccda1401cf51044901ce9de31f344e';
const asset = (name: string) =>
  readFileSync(new URL('./cmds-player/' + name, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

/** Only replace the standalone playback shell of this exact archived export. */
export function applyCmdsPlayer(html: string, file: string, sourceSha256: string) {
  if (file !== fileName) return html;
  assert.equal(sourceSha256, original, 'Review player compatibility against the new archive');
  const css = html.indexOf('body{margin:0;background:#0c1220');
  const endCss = html.indexOf('</style>', css);
  const js = html.indexOf('<script>');
  const endJs = html.indexOf('</script>', js);
  assert(css > 0 && endCss > css && js > endCss && endJs > js);
  assert.equal(js, html.lastIndexOf('<script>'));
  const style = asset('player.css') + asset('compat.css');
  const script = '/*! Slides Ultra 5.3.1 | ' + asset('LICENSE') + ' */\n' +
    transformSync(asset('player.js'), { loader: 'js', minify: true, target: 'es2022' }).code;
  assert(!/<\/style/i.test(style) && !/<\/script/i.test(script));
  return html.slice(0, css) + style + html.slice(endCss, js + '<script>'.length)
    + script + html.slice(endJs);
}
