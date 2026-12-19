// Recreate the pinned static player from a clean, local Slides Ultra checkout.
// No Obsidian process, user notes, fonts or content enter this build.
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, resolve } from 'node:path';

const root = resolve(process.argv[2] || process.env.ULTRA_ROOT);
const git = (...args) => execFileSync('git', ['-C', root, ...args], {encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'), 'b2d528bf0bda4ee86df37f87fb549cf81268e2df');
assert.equal(git('status','--porcelain','--','src','LICENSE'), '');
const out = (file, text) => writeFileSync(new URL(file, import.meta.url),
  text.replace(/\r\n/g,'\n').replace(/[ \t]+$/gm,'').trimEnd() + '\n');

function forStaticDeck({path}) {
  let src = readFileSync(path, 'utf8').replace(/\r\n/g,'\n');
  function change(before, after) {
    assert.equal(src.split(before).length, 2, 'Check upstream code near '+before);
    src = src.replace(before, () => after);
  }
  if (basename(path) === 'player.ts') {
    // Published pages are immutable. Keep reads lazy and skip redundant DOM writes.
    change('const searchText = () =>\n    slides.map', 'let textIndex: string[] | undefined;\n  const searchText = () => textIndex ??= slides.map');
    change('c.hidden = !reading && i !== current;\n      c.inert = c.hidden;',
      'const hidden = !reading && i !== current;\n      if (c.hidden !== hidden) c.hidden = hidden;\n      if (c.inert !== hidden) c.inert = hidden;');
    change('function size() {', 'let lastScale = -1;\n  function size() {');
    change('stage.style.setProperty("--scale", String(scale));',
      'if (lastScale === scale) return;\n    lastScale = scale;\n    stage.style.setProperty("--scale", String(scale));');
    change('stopEntry();\n        current = n;', 'stopEntry();\n        doc.dispatchEvent(new Event("pagechange"));\n        current = n;');
    change('const n = cards.findIndex((c) => c.offsetTop + c.clientHeight > y);', [
      'let lo = 0, hi = cards.length;',
      'while (lo < hi) {',
      '  const mid = (lo + hi) >>> 1, card = cards[mid];',
      '  if (card.offsetTop + card.clientHeight > y) hi = mid;',
      '  else lo = mid + 1;',
      '}',
      'const n = lo < cards.length ? lo : -1;',
    ].join('\n'));
  } else if (basename(path) === 'interaction.ts') {
    change('"[data-role],.gd-chip,', '".s51-heading,.s51-text,.s51-quantity,[data-role],.gd-chip,');
    change('if (e.matches(".hero")) mark', 'if (e.matches(".s51-heading,.s51-text,.s51-quantity")) mark(e.closest(".s51-card"));\n    if (e.matches(".hero")) mark');
  } else {
    change('const readings = all(".asu-voice-layout', 'const readings = all(".s51-heading,.s51-text,.asu-voice-layout');
  }
  return {contents:src, loader:'ts', resolveDir:dirname(path)};
}
const bundle = await build({
  entryPoints:[resolve(root,'src/v2/player.ts')], target:'es2022', platform:'node',
  format:'cjs', bundle:true, write:false, legalComments:'none',
  plugins:[{name:'static-archive', setup(b) {
    // The settings tab extends an Obsidian class at module evaluation time.
    // Its UI is unused in exports. Fail if any host API survives tree shaking.
    b.onResolve({filter:/^obsidian$/}, () => ({path:'obsidian', external:true, sideEffects:false}));
    b.onResolve({filter:/\/settings$/}, args => ({path:resolve(args.resolveDir, args.path+'.ts'), sideEffects:false}));
    b.onLoad({filter:/[\\/]src[\\/]v2[\\/](player|interaction|motion)\.ts$/}, forStaticDeck);
  }}]
});
assert(!bundle.outputFiles[0].text.includes('require("obsidian")'));
const module = {exports:{}};
new Function('exports','module','require',bundle.outputFiles[0].text)(
  module.exports,module,createRequire(import.meta.url));
const html = module.exports.player({pages:[{title:'',html:''}], css:'', energy:false,
  reduce:false, hideControls:true, live:false, actions:{}, bases:{}});
const tag = (name) => html.split('<'+name+'>')[1].split('</'+name+'>')[0].trim();
assert(tag('style').startsWith('body{margin:0;background:#0c1220'));
assert(tag('script').includes(')(document,0,0,false,false,true,false,'));
const notice = '/* Slides Ultra 5.3.1, MIT, 2026 achmage. Static 5.1 compatibility changes in regenerate.mjs. */\n';
out('LICENSE',readFileSync(resolve(root,'LICENSE'),'utf8'));
out('player.js',notice + tag('script'));
out('player.css',notice + tag('style'));
