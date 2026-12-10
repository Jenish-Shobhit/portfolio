import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

async function sources() {
  const files = (await readdir('src', { recursive: true })).filter(file => /\.jsx?$/.test(file));
  return Promise.all(files.map(async file => [file, await readFile(`src/${file}`, 'utf8')]));
}

test('every event listener a source file adds is also removed', async () => {
  for (const [file, code] of await sources()) {
    for (const [, type] of code.matchAll(/addEventListener\(\s*["']([^"']+)["']/g)) {
      assert.match(code, new RegExp(`removeEventListener\\(\\s*["']${type}["']`), `${file} never removes its "${type}" listener`);
    }
  }
});

test('every source file that requests an animation frame also cancels one', async () => {
  for (const [file, code] of await sources()) {
    if (code.includes('requestAnimationFrame(')) {
      assert.ok(code.includes('cancelAnimationFrame('), `${file} requests animation frames but never cancels them`);
    }
  }
});
