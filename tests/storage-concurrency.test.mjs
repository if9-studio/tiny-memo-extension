import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../memo-storage.js', import.meta.url), 'utf8');

function storageFixture(initial) {
  const state = { ...initial };
  const storage = {
    async get(keys) {
      const snapshot = Object.fromEntries(keys.map(key => [key, structuredClone(state[key])]));
      await delay(1);
      return snapshot;
    },
    async set(updates) {
      await delay(1);
      Object.assign(state, structuredClone(updates));
    },
  };
  const create = runInNewContext(source + '\ncreateTinyMemoStorage;', {});
  return { state, notes: create(storage) };
}

test('simultaneous appends preserve every selection', async () => {
  const { state, notes } = storageFixture({ memoNotes: ['old'] });
  assert.deepEqual(await Promise.all(['one', 'two', 'three'].map(note => notes.appendNote(note))), [2, 3, 4]);
  assert.deepEqual(state.memoNotes, ['old', 'one', 'two', 'three']);
});

test('clearing a clipboard snapshot keeps intervening notes and rejects obsolete clears', async () => {
  const { state, notes } = storageFixture({ memoNotes: ['same'] });
  const results = await Promise.all([notes.appendNote('same'), notes.clearCopiedNotes(['same'], 0)]);
  assert.deepEqual(results, [2, true]);
  assert.deepEqual(state.memoNotes, ['same']);
  assert.equal(await notes.clearCopiedNotes(['same'], 0), false);
  assert.deepEqual(state.memoNotes, ['same']);
});

test('two popup writes operate on the current site rules by value', async () => {
  const old = { domain: 'a.example', selector: 'article' };
  const keep = { domain: 'b.example', selector: 'main' };
  const add = { domain: 'c.example', selector: 'section' };
  const { state, notes } = storageFixture({ siteConfigs: [old, keep] });
  await Promise.all([notes.changeSiteConfig('remove', old), notes.changeSiteConfig('add', add)]);
  assert.deepEqual(state.siteConfigs, [keep, add]);
});
