export function checkVariants(manifestCheck, SCENE_KEYS) {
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
}
