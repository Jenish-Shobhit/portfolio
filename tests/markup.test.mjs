import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('the HTML entry point contains no comments', async () => {
  assert.doesNotMatch(await readFile('index.html', 'utf8'), /<!--/);
});
