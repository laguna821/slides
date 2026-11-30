import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {compactSearchIndex,readSearchIndex} from '../src/lib/search';
import {sha} from './web-assets';

/** Only the deployment's two search payloads change; dist remains version 1. */
export async function compactSearchIndexes(root: string) {
  const files: {path: string; entries: number; works: number; beforeBytes: number; afterBytes: number; savedBytes: number; sourceSha256: string; outputSha256: string}[] = [];
  for (const file of ['search-index.json', 'en/search-index.json']) {
    const target = path.join(root, file);
    const original = await fs.readFile(target, 'utf8');
    const entries = readSearchIndex(JSON.parse(original));
    const packed = compactSearchIndex(entries);
    const output = JSON.stringify(packed);
    // A publication build must reject any loss, coercion or reordering.
    assert.deepEqual(readSearchIndex(JSON.parse(output)), entries, 'Search index round-trip changed: ' + file);
    const beforeBytes = Buffer.byteLength(original), afterBytes = Buffer.byteLength(output);
    assert(afterBytes <= beforeBytes, 'Search index compaction grew: ' + file);
    await fs.writeFile(target, output);
    files.push({path:file,entries:entries.length,works:packed.bases.length,beforeBytes,afterBytes,savedBytes:beforeBytes-afterBytes,sourceSha256:sha(original),outputSha256:sha(output)});
  }
  return {version:2,files,savedBytes:files.reduce((sum,file)=>sum+file.savedBytes,0)};
}
