// The MV3 service worker owns all read/modify/write operations on shared lists.
globalThis.createTinyMemoStorage = function (storage) {
  let pending = Promise.resolve();

  function serialize(write) {
    const result = pending.then(write);
    pending = result.catch(() => {});
    return result;
  }

  function requireList(value, name) {
    if (value === undefined) return [];
    if (!Array.isArray(value)) throw new TypeError(`Invalid ${name} in storage`);
    return value;
  }

  return {
    appendNote(note) {
      return serialize(async () => {
        const { memoNotes } = await storage.get(["memoNotes"]);
        const notes = requireList(memoNotes, "memoNotes");
        await storage.set({ memoNotes: [...notes, note] });
        return notes.length + 1;
      });
    },

    clearCopiedNotes(copied, revision) {
      return serialize(async () => {
        if (!Array.isArray(copied) || !copied.length) return false;
        const { memoNotes, memoNotesClearRevision: current = 0 } =
          await storage.get(["memoNotes", "memoNotesClearRevision"]);
        const notes = requireList(memoNotes, "memoNotes");
        if (current !== revision || !copied.every((note, index) => note === notes[index])) return false;
        await storage.set({ memoNotes: notes.slice(copied.length), memoNotesClearRevision: current + 1 });
        return true;
      });
    },

    changeSiteConfig(action, config) {
      return serialize(async () => {
        if (!["add", "remove"].includes(action) ||
            typeof config?.domain !== "string" || !config.domain ||
            typeof config?.selector !== "string" || !config.selector) return { success: false };
        const { siteConfigs } = await storage.get(["siteConfigs"]);
        const configs = requireList(siteConfigs, "siteConfigs");
        const matches = item => item.domain === config.domain && item.selector === config.selector;
        if (action === "add" && configs.some(matches)) return { success: false, duplicate: true };
        const updated = action === "add" ? [...configs, config] : configs.filter(item => !matches(item));
        await storage.set({ siteConfigs: updated });
        return { success: true };
      });
    },
  };
};
