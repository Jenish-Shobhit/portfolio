import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../src/data/portfolio.js';
import { pageTitle } from '../src/lib/pageTitle.js';

test('case-study titles survive the trailing slash added to direct links', () => {
  for (const { id, name } of PROJECTS) {
    assert.equal(pageTitle(`/work/${id}`), `${name} — Jenish Shobhit`);
    assert.equal(pageTitle(`/work/${id}/`), `${name} — Jenish Shobhit`);
  }
});

test('case-study titles survive percent-encoded links, which the router decodes', () => {
  for (const { id, name } of PROJECTS) {
    const encoded = [...id].map(character => `%${character.charCodeAt(0).toString(16)}`).join('');
    assert.equal(pageTitle(`/work/${encoded}/`), `${name} — Jenish Shobhit`);
  }
});

test('paths without a case study use the site title', () => {
  for (const path of ['/', '/work', '/work/unknown', '/work/paneflo/extra']) {
    assert.equal(pageTitle(path), 'Jenish Shobhit');
  }
});
