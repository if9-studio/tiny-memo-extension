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


test('quota failures preserve stored notes and do not poison later writes', async () => {
  const state = { memoNotes: ['existing'] };
  let full = true;
  const storage = {
    async get() { return structuredClone(state); },
    async set(update) {
      if (full) throw new Error('QUOTA_BYTES quota exceeded');
      Object.assign(state, structuredClone(update));
    },
  };
  const create = runInNewContext(source + '\ncreateTinyMemoStorage;', {});
  const notes = create(storage);
  await assert.rejects(notes.appendNote('too large'), /QUOTA_BYTES/);
  assert.deepEqual(state.memoNotes, ['existing']);
  full = false;
  assert.equal(await notes.appendNote('retry'), 2);
  assert.deepEqual(state.memoNotes, ['existing', 'retry']);
});

test('popup renders hostile note text as textarea value, never HTML or a link', async () => {
  const popupSource = await readFile(new URL('../popup-sections.js', import.meta.url), 'utf8');
  const elements = Object.fromEntries(['notesDisplay', 'notesCountBadge', 'copyMarkdownBtn', 'clearNotesBtn'].map(id => [id, {
    value: '', textContent: '', addEventListener() {},
    set innerHTML(value) { throw new Error(`unsafe HTML: ${value}`); },
  }]));
  const hostile = '<img src=x onerror=alert(1)> javascript:alert(1) & "quoted"';
  const context = { document: { getElementById: id => elements[id] }, chrome: { storage: { local: { get: async () => ({ memoNotes: [hostile] }) } } }, console };
  const create = runInNewContext(popupSource + '\ncreateTinyMemoPopupNotes;', context);
  await create({ t: key => key, showStatus() {} }).loadNotes();
  assert.equal(elements.notesDisplay.value, hostile);
});

test('background reports a quota failure to the capture caller and page', async () => {
  const background = await readFile(new URL('../background.js', import.meta.url), 'utf8');
  const listeners = {};
  const event = name => ({ addListener: fn => { listeners[name] = fn; } });
  const notices = [];
  const chrome = {
    storage: { local: { get: async () => ({}), set: async () => { throw new Error('QUOTA_BYTES exceeded'); } }, onChanged: event('changed') },
    runtime: { onInstalled: event('installed'), onStartup: event('startup'), onMessage: event('message'), getURL: x => x },
    contextMenus: { onClicked: event('context') },
    commands: { onCommand: event('command') },
    scripting: { executeScript: async args => notices.push(args) },
  };
  const context = { chrome, console, importScripts() {}, showTinyMemoSaveError() {},
    TinyMemoI18n: { getActiveLanguage: async () => 'en', createTranslator: () => key => key },
  };
  const messages = await readFile(new URL('../background-messages.js', import.meta.url), 'utf8');
  runInNewContext(source + '\n' + messages + '\n' + background, context);
  const response = await new Promise(resolve => listeners.message({ type: 'SELECTION_FROM_CONTENT_SCRIPT', text: 'hello' }, { tab: { id: 7 } }, resolve));
  assert.equal(response.success, false);
  assert.equal(response.error, 'background.storageFull');
  await delay(0);
  assert.equal(notices[0].target.tabId, 7);
  assert.equal(notices[0].args[0], 'background.storageFull');
});

test('invalid stored lists fail safely without overwriting corrupted data', async () => {
  const { state, notes } = storageFixture({ memoNotes: '{invalid JSON', siteConfigs: {} });
  await assert.rejects(notes.appendNote('new'), /Invalid memoNotes/);
  await assert.rejects(notes.clearCopiedNotes(['old'], 0), /Invalid memoNotes/);
  await assert.rejects(notes.changeSiteConfig('add', { domain: 'a', selector: 'p' }), /Invalid siteConfigs/);
  assert.equal(state.memoNotes, '{invalid JSON');
  assert.deepEqual(state.siteConfigs, {});
  state.memoNotes = [];
  assert.equal(await notes.appendNote('retry'), 1);
});

test('popup falls back safely when stored notes are malformed', async () => {
  const popupSource = await readFile(new URL('../popup-sections.js', import.meta.url), 'utf8');
  const elements = Object.fromEntries(['notesDisplay', 'notesCountBadge', 'copyMarkdownBtn', 'clearNotesBtn'].map(id => [id, {
    value: 'stale', textContent: '', addEventListener() {},
  }]));
  const statuses = [];
  const context = { document: { getElementById: id => elements[id] }, chrome: { storage: { local: { get: async () => ({ memoNotes: '{broken' }) } } }, console: { error() {} } };
  const create = runInNewContext(popupSource + '\ncreateTinyMemoPopupNotes;', context);
  await create({ t: key => key, showStatus: (...args) => statuses.push(args) }).loadNotes();
  assert.equal(elements.notesDisplay.value, '');
  assert.deepEqual(statuses, [['popup.loadNotesError', 'error']]);
});
