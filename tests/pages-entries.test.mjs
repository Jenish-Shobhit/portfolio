import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import config from '../vite.config.js';
import { PROJECTS } from '../src/data/portfolio.js';

async function writePagesEntries(html) {
  const plugin = config({ mode: 'pages', command: 'build' }).plugins.flat().find(({ name }) => name === 'pages-entries');
  const dir = await mkdtemp(join(tmpdir(), 'pages-entries-'));
  await writeFile(join(dir, 'index.html'), html);
  plugin.writeBundle({ dir });
  return dir;
}

test('the Pages build gives every case study its own entry page', async () => {
  const dir = await writePagesEntries('<p>entry</p>');
  try {
    for (const { id } of PROJECTS) {
      assert.equal(await readFile(join(dir, 'work', id, 'index.html'), 'utf8'), '<p>entry</p>', id);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('the Pages build serves the site for unknown paths through 404.html', async () => {
  const dir = await writePagesEntries('<p>entry</p>');
  try {
    assert.equal(await readFile(join(dir, '404.html'), 'utf8'), '<p>entry</p>');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
