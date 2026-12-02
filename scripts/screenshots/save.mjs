import { execFileSync } from "node:child_process";
import fsp from "node:fs/promises";
import path from "node:path";
import { renderCompositorHtml } from "./compositor.mjs";
import { capturePng, parseWebpDimensions, sha256 } from "./verify.mjs";

export async function saveScreenshot({ bgPngBuffer, popupPngBuffer, theme, compositorPage, tempWorkDir, outDir, locale, sceneKey, manifestCheck }) {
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
