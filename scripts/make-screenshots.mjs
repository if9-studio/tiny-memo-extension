#!/usr/bin/env node
/**
 * Generates 20 sanitized 2880x1800 (@2x Retina) WebP screenshots for Tiny Memo
 * across {en, zh-CN} x {light, dark} by loading the real MV3 extension in Playwright
 * Chromium and pairing localized fictional reading workspaces with real inline
 * selection/hover controls (inline_button_handler.js) and real popup.html UI.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import { renderWorkspaceHtml } from "./screenshots/workspace.mjs";
import { buildPopupThemeCss, renderCompositorHtml } from "./screenshots/compositor.mjs";
import { startLocalServers } from "./screenshots/servers.mjs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const FIXTURES_PATH = path.join(ROOT, "demo", "fixtures.json");
const OUT_ROOT = path.join(ROOT, "site", "public", "screenshots");
const ICON_PATH = path.join(ROOT, "icons", "icon48.png");

const HAN_RE = /[\u3400-\u9fff\uf900-\ufaff]/u;
const FORBIDDEN_RE = /lorem ipsum|@gmail\.com|@qq\.com/i;
const LANGS = ["en", "zh-CN"];
const THEMES = ["light", "dark"];
const SCENE_KEYS = [
  "01-inline-selection-capture",
  "02-popup-memo-stream",
  "03-instant-search-tag-filter",
  "04-quick-note-composer",
  "05-markdown-export-locale",
];

async function loadPlaywright() {
  const candidates = [
    "playwright",
    process.env.PLAYWRIGHT_PATH,
    "/Users/redwinam/Developer/bin/开发启动器/node_modules/playwright/index.mjs",
  ].filter(Boolean);
  for (const mod of candidates) {
    try {
      return await import(mod);
    } catch {
      // Try next candidate
    }
  }
  throw new Error("Playwright not found. Set PLAYWRIGHT_PATH or install playwright.");
}

function parseWebpDimensions(buffer) {
  if (buffer.length < 30) throw new Error("File too small to be WebP");
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error("Invalid RIFF/WEBP signature");
  }
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)),
      height: 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)),
    };
  }
  if (chunk === "VP8 " && buffer[23] === 0x9d && buffer[24] === 0x01 && buffer[25] === 0x2a) {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L" && buffer[20] === 0x2f) {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  throw new Error(`Unsupported WebP chunk: ${chunk}`);
}

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

async function assertCleanDom(page, locale, label) {
  const report = await page.evaluate(() => {
    const isVisible = (el) => {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
      const closedDetails = el.closest("details:not([open])");
      if (closedDetails && !el.closest("summary")) return false;
      return true;
    };

    const chunks = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || !isVisible(parent)) continue;
      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) continue;
      const txt = node.nodeValue?.trim();
      if (txt) chunks.push(txt);
    }
    document.querySelectorAll("textarea, input, select").forEach((el) => {
      if (!isVisible(el)) return;
      if (el.tagName === "SELECT") {
        const selected = el.options?.[el.selectedIndex];
        if (selected?.textContent) chunks.push(selected.textContent.trim());
      } else if ("value" in el && el.value) {
        chunks.push(String(el.value));
      }
      if ("placeholder" in el && el.placeholder) {
        chunks.push(String(el.placeholder));
      }
    });
    return chunks.join("\n");
  });

  if (FORBIDDEN_RE.test(report)) {
    throw new Error(`Forbidden text found in ${label}: ${report.match(FORBIDDEN_RE)?.[0]}`);
  }
  if (locale === "en" && HAN_RE.test(report)) {
    throw new Error(`Han character leaked into EN DOM (${label}): "${report.match(HAN_RE)?.[0]}"`);
  }
}

async function capturePng(page, outputPath) {
  // The three pages share an isolated headless context. Activate the one being captured.
  await page.bringToFront();
  return page.screenshot({ path: outputPath, type: "png", timeout: 20_000 });
}

async function main() {
  const fixtures = JSON.parse(await fsp.readFile(FIXTURES_PATH, "utf8"));
  const iconDataUri = `data:image/png;base64,${(await fsp.readFile(ICON_PATH)).toString("base64")}`;
  const { chromium } = await loadPlaywright();

  const servers = await startLocalServers(fixtures);
  const userDataDir = await fsp.mkdtemp(path.join(os.tmpdir(), "tiny-memo-shots-"));
  const tempWorkDir = await fsp.mkdtemp(path.join(os.tmpdir(), "tiny-memo-png-"));

  let context;
  const manifestCheck = new Map();

  try {
    context = await chromium.launchPersistentContext(userDataDir, {
      channel: "chromium",
      headless: true,
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      args: [
        `--disable-extensions-except=${ROOT}`,
        `--load-extension=${ROOT}`,
        "--no-sandbox",
      ],
    });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    let [sw] = context.serviceWorkers();
    if (!sw) sw = await context.waitForEvent("serviceworker", { timeout: 10000 });
    const extId = new URL(sw.url()).host;

    const popupUrl = `chrome-extension://${extId}/popup.html`;
    const workspacePage = await context.newPage();
    const compositorPage = await context.newPage();

    for (const locale of LANGS) {
      const loc = fixtures.locales[locale];
      servers.setVoiceLocale(locale);

      for (const theme of THEMES) {
        const outDir = path.join(OUT_ROOT, locale, theme);
        await fsp.mkdir(outDir, { recursive: true });

        for (const sceneKey of SCENE_KEYS) {
          const scene = loc.scenes[sceneKey];
          const popupCfg = scene.popup;

          // Seed extension storage cleanly for the scene
          const extSeedPage = await context.newPage();
          await extSeedPage.goto(popupUrl);
          await extSeedPage.evaluate(
            async ({ lang, notes, mergeMultiline, autoTts, hoverButtons, siteConfigs, ttsVoice }) => {
              await chrome.storage.local.set({
                appLanguage: lang,
                memoNotes: notes,
                mergeMultilineSetting: mergeMultiline,
                autoTtsSetting: autoTts,
                hoverButtonsSetting: hoverButtons,
                siteConfigs,
                ttsVoice,
              });
            },
            {
              lang: locale,
              notes: scene.notes,
              mergeMultiline: popupCfg.mergeMultiline,
              autoTts: popupCfg.autoTts,
              hoverButtons: popupCfg.hoverButtons,
              siteConfigs: sceneKey === "03-instant-search-tag-filter" ? [] : loc.siteConfigs,
              ttsVoice: popupCfg.ttsVoice,
            }
          );

          // 1. Render workspace page with real content script (inline_button_handler.js)
          servers.setHtml(renderWorkspaceHtml({ locale, theme, sceneKey, fixtures, iconDataUri }));
          await workspacePage.goto(servers.articleUrl, { waitUntil: "networkidle" });
          await workspacePage.waitForTimeout(250);

          if (scene.selectedText) {
            await workspacePage.evaluate((targetText) => {
              const paragraphs = Array.from(document.querySelectorAll(".essay-body p"));
              for (const p of paragraphs) {
                const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
                let node;
                while ((node = walker.nextNode())) {
                  const idx = node.nodeValue.indexOf(targetText);
                  if (idx !== -1) {
                    const range = document.createRange();
                    range.setStart(node, idx);
                    range.setEnd(node, idx + targetText.length);
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                    p.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
                    return true;
                  }
                }
              }
              throw new Error(`Could not find target selection text: ${targetText}`);
            }, scene.selectedText);
            await workspacePage.waitForTimeout(180);
          }

          if (sceneKey === "03-instant-search-tag-filter") {
            const targetPara = workspacePage.locator(`.result-card[data-card="${scene.hoverTargetIndex}"] .hover-target-p`);
            const box = await targetPara.boundingBox();
            if (!box) throw new Error("Missing hover target paragraph bounding box");
            await workspacePage.mouse.move(box.x + 24, box.y + 12);
            await workspacePage.waitForTimeout(220);
          }

          await assertCleanDom(workspacePage, locale, `${locale}/${theme}/${sceneKey} workspace`);
          const bgPngBuffer = await capturePng(workspacePage);

          // Restore real domain siteConfigs before capturing popup.html
          if (sceneKey === "03-instant-search-tag-filter") {
            await extSeedPage.evaluate(async (siteConfigs) => {
              await chrome.storage.local.set({ siteConfigs });
            }, loc.siteConfigs);
          }

          // 2. Render real extension popup.html at @2x with clean theme styling
          await extSeedPage.setViewportSize({ width: 420, height: 760 });
          await extSeedPage.goto(`${popupUrl}?lang=${encodeURIComponent(locale)}`, { waitUntil: "networkidle" });
          await extSeedPage.addStyleTag({ content: buildPopupThemeCss(theme) });
          await extSeedPage.waitForTimeout(220);

          if (popupCfg.openSiteRules) {
            await extSeedPage.evaluate(() => {
              const details = document.querySelector("#siteConfigSection details");
              if (details) details.setAttribute("open", "");
            });
          }
          if (popupCfg.triggerCopyFeedback) {
            await extSeedPage.click("#copyMarkdownBtn");
            await extSeedPage.waitForTimeout(120);
          }
          if (popupCfg.openLanguageMenu && locale !== "en") {
            await extSeedPage.evaluate(() => {
              const menu = document.getElementById("languageMenu");
              if (menu) menu.setAttribute("open", "");
            });
          }
          await extSeedPage.evaluate(() => {
            const ta = document.getElementById("notesDisplay");
            if (ta) {
              ta.style.height = "auto";
              ta.style.height = `${Math.max(132, Math.min(240, ta.scrollHeight + 8))}px`;
            }
          });
          await extSeedPage.waitForTimeout(120);

          await assertCleanDom(extSeedPage, locale, `${locale}/${theme}/${sceneKey} popup`);
          const popupHeight = await extSeedPage.evaluate(() => Math.ceil(document.body.getBoundingClientRect().height));
          await extSeedPage.setViewportSize({ width: 420, height: Math.max(260, Math.min(820, popupHeight)) });
          await extSeedPage.waitForTimeout(100);
          const popupPngBuffer = await capturePng(extSeedPage);
          await extSeedPage.close();

          // 3. Composite workspace + real popup popover into 2880x1800 PNG -> WebP
          const bgDataUri = `data:image/png;base64,${bgPngBuffer.toString("base64")}`;
          const popupDataUri = `data:image/png;base64,${popupPngBuffer.toString("base64")}`;
          await compositorPage.setContent(renderCompositorHtml({ bgDataUri, popupDataUri, theme }), {
            waitUntil: "load",
          });
          await compositorPage.waitForTimeout(80);

          const rawPngPath = path.join(tempWorkDir, `${locale}-${theme}-${sceneKey}.png`);
          const outWebpPath = path.join(outDir, `${sceneKey}.webp`);
          await capturePng(compositorPage, rawPngPath);
          execFileSync("cwebp", ["-quiet", "-q", "90", rawPngPath, "-o", outWebpPath]);

          const webpBuf = await fsp.readFile(outWebpPath);
          const dims = parseWebpDimensions(webpBuf);
          if (dims.width !== 2880 || dims.height !== 1800) {
            throw new Error(`Invalid dimensions ${dims.width}x${dims.height} for ${outWebpPath}`);
          }
          if (webpBuf.length === 0 || webpBuf.length >= 5 * 1024 * 1024) {
            throw new Error(`Invalid file size ${webpBuf.length} for ${outWebpPath}`);
          }
          manifestCheck.set(`${locale}/${theme}/${sceneKey}`, {
            path: outWebpPath,
            bytes: webpBuf.length,
            sha256: sha256(webpBuf),
          });
          console.log(`Generated ${locale}/${theme}/${sceneKey}.webp (${dims.width}x${dims.height}, ${webpBuf.length} B)`);
        }
      }
    }

    // Cross-variant uniqueness assertions
    for (const sceneKey of SCENE_KEYS) {
      const enLight = manifestCheck.get(`en/light/${sceneKey}`);
      const enDark = manifestCheck.get(`en/dark/${sceneKey}`);
      const zhLight = manifestCheck.get(`zh-CN/light/${sceneKey}`);
      const zhDark = manifestCheck.get(`zh-CN/dark/${sceneKey}`);
      if (enLight.sha256 === enDark.sha256) throw new Error(`light/dark identical for en/${sceneKey}`);
      if (zhLight.sha256 === zhDark.sha256) throw new Error(`light/dark identical for zh-CN/${sceneKey}`);
      if (enLight.sha256 === zhLight.sha256) throw new Error(`en/zh-CN identical for light/${sceneKey}`);
      if (enDark.sha256 === zhDark.sha256) throw new Error(`en/zh-CN identical for dark/${sceneKey}`);
    }
    console.log(`All ${manifestCheck.size} screenshots verified at 2880x1800 WebP.`);
  } finally {
    if (context) await context.close();
    await servers.close();
    await fsp.rm(userDataDir, { recursive: true, force: true });
    await fsp.rm(tempWorkDir, { recursive: true, force: true });
  }
}

await main();
