import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { applyCmdsPlayer } from '../scripts/cmds-player';

const file = 'decks/cmds-harness-engineering-2026-12-19/v1.1.0/index.html';
const source = readFileSync('public/' + file, 'utf8');
const hash = createHash('sha256').update(source).digest('hex');
const body = (html: string) => html.slice(html.indexOf('<body'), html.indexOf('<script>'));

test('CMDS web player leaves every sheet, media reference and control intact', () => {
  const web = applyCmdsPlayer(source, file, hash);
  assert.equal(body(web), body(source));
  assert.equal(body(web).match(/class="slide"/g)?.length, 57);
  assert.equal(web.match(/<script>/g)?.length, 1);
  assert.match(web, /Slides Ultra 5\.3\.1/);
  assert.doesNotMatch(web.slice(web.indexOf('<script>')), /require\(["']obsidian/);
  assert.doesNotThrow(() => new Function(web.split('<script>')[1].split('</script>')[0]));
});

test('the adapter cannot follow a different archive or apply to another deck', () => {
  assert.throws(() => applyCmdsPlayer(source, file, 'changed'), /compatibility/);
  assert.equal(applyCmdsPlayer('other', 'decks/other/index.html', 'other'), 'other');
});
