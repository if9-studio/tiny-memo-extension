import { createHash } from "node:crypto";
const HAN_RE = /[\u3400-\u9fff\uf900-\ufaff]/u;
const FORBIDDEN_RE = /lorem ipsum|@gmail\.com|@qq\.com/i;
export async function loadPlaywright() {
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

export function parseWebpDimensions(buffer) {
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

export function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

export async function assertCleanDom(page, locale, label) {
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

export async function capturePng(page, outputPath) {
  // The three pages share an isolated headless context. Activate the one being captured.
  await page.bringToFront();
  return page.screenshot({ path: outputPath, type: "png", timeout: 20_000 });
}

