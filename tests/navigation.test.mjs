import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { PROJECTS } from '../src/data/portfolio.js';
import { caseStudyAt } from '../src/lib/navigation.js';

test('case-study paths resolve to their project with or without a trailing slash', () => {
  for (const project of PROJECTS) {
    assert.equal(caseStudyAt(`/work/${project.id}`), project);
    assert.equal(caseStudyAt(`/work/${project.id}/`), project);
  }
});

test('every path the homepage renders on resolves to no case study', () => {
  for (const path of ['/', '/index.html', '/missing', '/work', '/work/', '/work/unknown', '/work/paneflo/extra']) {
    assert.equal(caseStudyAt(path), null, path);
  }
});

test('source files never compare the pathname by string equality', async () => {
  const files = (await readdir('src', { recursive: true })).filter(file => /\.jsx?$/.test(file));
  for (const file of files) {
    assert.doesNotMatch(await readFile(`src/${file}`, 'utf8'), /pathname\s*[!=]==?|[!=]==?\s*pathname/, file);
  }
});
