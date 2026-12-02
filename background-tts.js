async function synthesizeSpeech(text) {
  const t = await getTranslator();
  try {
    const settings = await chrome.storage.local.get(["ttsVoice"]);
    const voice = settings.ttsVoice || "zh-CN-XiaoxiaoNeural";

    const response = await fetch("http://localhost:5020/api/tts", {
      method: "POST",
      signal: AbortSignal.timeout(120000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        voice,
        return_type: "url",
      }),
    });

    if (!response.ok) {
      throw new Error(t("background.ttsRequestFailed", { status: response.status }));
    }

    const data = await response.json();
    if (data.success) {
      return data.audio_url;
    }
    throw new Error(data.error || t("background.ttsServiceError"));
  } catch (error) {
    console.error("[Tiny Memo] TTS synthesis error:", error);
    return null;
  }
}

async function getAvailableVoices() {
  const t = await getTranslator();
  try {
    const response = await fetch("http://localhost:5020/api/voices", { signal: AbortSignal.timeout(15000) });
    if (!response.ok) {
      throw new Error(t("background.fetchVoicesFailed", { status: response.status }));
    }
    return await response.json();
  } catch (error) {
    console.error("[Tiny Memo] Error fetching TTS voices:", error);
    return {};
  }
}

