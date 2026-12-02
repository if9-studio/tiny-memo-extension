#!/usr/bin/env node
// Unified verification gate for Tiny Memo extension i18n + site build + SEO/static checks.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LANG_LABELS, SUPPORTED_LANGS } from "../site/src/brand.mjs";
import { SUPPORTED_LOCALES } from "./sync-locales.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const FIXED_10_ORDER = ["en", "de", "es", "fr", "pt-BR", "ru", "ja", "ko", "zh-CN", "zh-TW"];
const NON_CJK_LOCALES = ["en", "de", "es", "fr", "pt-BR", "ru"];
const HAN_RE = /[\u3400-\u9fff\uf900-\ufaff]/;

function run(cmd, args, env = {}) {
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  if (res.status !== 0) {
    process.exit(res.status || 1);
  }
}

assert.deepEqual(SUPPORTED_LOCALES, FIXED_10_ORDER, "Extension SUPPORTED_LOCALES must match 10-language fixed order");
assert.deepEqual(SUPPORTED_LANGS, FIXED_10_ORDER, "Site SUPPORTED_LANGS must match 10-language fixed order");
assert.deepEqual(Object.keys(LANG_LABELS), FIXED_10_ORDER, "Site LANG_LABELS must match 10-language fixed order");
for (const [code, label] of Object.entries(LANG_LABELS)) {
  assert.ok(!/[()（）]/.test(label), `Endonym for ${code} must not contain parentheses: ${label}`);
}
for (const locale of NON_CJK_LOCALES) {
  const raw = await readFile(path.join(ROOT, "Locales", `${locale}.json`), "utf8");
  assert.equal(raw.match(HAN_RE), null, `Unexpected Chinese character in Locales/${locale}.json`);
}

run("node", ["site/tools/build.mjs"], {
  TINY_MEMO_BUILD_OFFLINE: process.env.TINY_MEMO_BUILD_OFFLINE ?? "1",
});
run("node", ["--test", "tests/i18n-seo.test.mjs", "tests/storage-concurrency.test.mjs", "site/tools/site.test.mjs"], {
  TINY_MEMO_BUILD_OFFLINE: process.env.TINY_MEMO_BUILD_OFFLINE ?? "1",
});
