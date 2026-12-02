import http from "node:http";

export async function startLocalServers(fixtures) {
  let currentHtml = "<!doctype html><html><body></body></html>";

  const articleServer = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(currentHtml);
  });
  await new Promise((resolve) => articleServer.listen(0, "127.0.0.1", resolve));
  const articlePort = articleServer.address().port;

  let activeVoiceSet = fixtures.ttsVoices;
  let ttsServer = null;
  try {
    ttsServer = http.createServer((req, res) => {
      if (req.url === "/api/voices") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(activeVoiceSet));
        return;
      }
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: false }));
    });
    await new Promise((resolve, reject) => {
      ttsServer.once("error", reject);
      ttsServer.listen(5020, "127.0.0.1", resolve);
    });
  } catch {
    ttsServer = null;
  }

  return {
    articleUrl: `http://127.0.0.1:${articlePort}/`,
    setHtml(html) {
      currentHtml = html;
    },
    setVoiceLocale(locale) {
      activeVoiceSet = locale === "zh-CN" ? fixtures.ttsVoicesZh : fixtures.ttsVoices;
    },
    async close() {
      await new Promise((resolve) => articleServer.close(resolve));
      if (ttsServer) await new Promise((resolve) => ttsServer.close(resolve));
    },
  };
}
