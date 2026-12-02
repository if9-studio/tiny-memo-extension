import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const read = name => readFile(new URL(`../${name}`, import.meta.url), "utf8");
const manifest = JSON.parse(await read("manifest.json"));
const popupSource = await read(manifest.action.default_popup.replace(/\.html$/, ".js"));
const notesSource = await read("popup-sections.js");

for (const url of ["chrome://settings/", "https://chromewebstore.google.com/detail/example", "file:///tmp/note.html", "about:blank"]) {
  test(`extension action opens local notes on ${url}`, async () => {
    assert.equal(manifest.action.default_popup, "popup.html");
    const elements = new Map();
    const element = () => ({ dataset: {}, addEventListener() {}, setAttribute() {}, removeAttribute() {},
      querySelector() { return null; }, querySelectorAll() { return []; }, hasAttribute() { return false; } });
    let init, injections = 0;
    const document = { documentElement: {}, getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
      addEventListener(type, listener) { if (type === "DOMContentLoaded") init = listener; } };
    const chrome = { storage: { local: { get: async () => ({ memoNotes: ["local note"] }) }, onChanged: { addListener() {} } },
      tabs: { query: async () => [{ url }] }, scripting: { executeScript() { injections++; throw Error("Cannot access page"); } } };
    const noop = () => {};
    const context = { document, chrome, console, setTimeout, clearTimeout,
      TinyMemoI18n: { createTranslator: () => key => key, getActiveLanguage: async () => "en", normalizeLanguagePreference: x => x, renderBrandTextHtml: x => x, getWebsiteUrl: () => "https://example.com" },
      createTinyMemoPopupSettings: () => ({ refreshVoices: noop, loadMergeSetting: noop, loadAutoTtsSetting: noop, loadHoverButtonsSetting: noop, loadTtsVoices: noop }),
      createTinyMemoPopupSites: () => ({ relabel: noop, loadSiteConfigs: noop }) };
    vm.runInNewContext(notesSource + "\n" + popupSource, context);
    await assert.doesNotReject(init());
    assert.equal(elements.get("notesDisplay").value, "local note");
    assert.equal(injections, 0);
  });
}

test("shortcut handles scripting rejection on restricted pages", async () => {
  const listeners = {};
  const event = name => ({ addListener: fn => { listeners[name] = fn; } });
  const errors = [];
  const chrome = { storage: { local: {}, onChanged: event("changed") },
    runtime: { onInstalled: event("installed"), onStartup: event("startup") },
    contextMenus: { onClicked: event("context") }, commands: { onCommand: event("command") },
    scripting: { executeScript: async () => { throw Error("Cannot access page"); } } };
  const context = { chrome, console: { log() {}, error: (...args) => errors.push(args) }, importScripts() {},
    createTinyMemoStorage: () => ({}), registerTinyMemoMessages() {} };
  vm.runInNewContext(await read("background.js"), context);
  await assert.doesNotReject(listeners.command("add-selection-shortcut", { id: 1 }));
  assert.equal(errors.length, 1);
});
