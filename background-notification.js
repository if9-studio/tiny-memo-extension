function showTinyMemoNotification(noteCount, strings) {
  const copy = strings || {};
  const existingNotification = document.getElementById("tiny-memo-notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  const notificationId = "tiny-memo-notification";
  const notification = document.createElement("div");
  notification.id = notificationId;

  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    color: "#FFFFFF",
    padding: "12px 18px",
    borderRadius: "6px",
    zIndex: "2147483647",
    fontFamily: "sans-serif",
    fontSize: "14px",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
    opacity: "0",
    transition: "opacity 0.3s ease-in-out",
  });

  const message = document.createElement("span");
  message.textContent = copy.noteAdded || `+1 (${noteCount})`;
  message.style.whiteSpace = "nowrap";
  message.style.fontVariantNumeric = "tabular-nums";
  notification.appendChild(message);

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = copy.copyAndClear || "Copy & Clear";
  Object.assign(button.style, {
    backgroundColor: "#4CAF50",
    border: "none",
    color: "#FFFFFF",
    padding: "6px 10px",
    textAlign: "center",
    textDecoration: "none",
    display: "inline-block",
    fontSize: "12px",
    fontWeight: "500",
    borderRadius: "4px",
    cursor: "pointer",
    flexShrink: "0",
  });

  let timeoutId = null;
  const removeNotification = (force = false) => {
    if (timeoutId) clearTimeout(timeoutId);
    const elem = document.getElementById(notificationId);
    if (elem) {
      elem.style.opacity = "0";
      setTimeout(
        () => {
          elem.remove();
        },
        force ? 0 : 300
      );
    }
  };

  button.onclick = () => {
    try {
      chrome.storage.local.get(["memoNotes", "memoNotesClearRevision"], async (result) => {
        if (chrome.runtime.lastError) {
          message.textContent = copy.fetchNotesError || "Error";
          return;
        }
        const notes = result.memoNotes || [];
        if (notes.length > 0) {
          const markdownNotes = notes.map((note) => `- ${note}`).join("\n");
          try {
            await navigator.clipboard.writeText(markdownNotes);
            chrome.runtime.sendMessage({ type: "COPY_AND_CLEAR_REQUEST", notes, revision: result.memoNotesClearRevision ?? 0 }, (response) => {
              if (chrome.runtime.lastError) {
                message.textContent = copy.clearFailedComm || "Error";
              } else if (response && response.success) {
                message.textContent = copy.clearSuccess || "Cleared";
              } else {
                message.textContent = response?.message || copy.clearFailed || "Error";
              }
              setTimeout(() => removeNotification(false), 900);
            });
          } catch (_copyError) {
            message.textContent = copy.copyFailed || "Copy failed";
            setTimeout(() => removeNotification(false), 1200);
          }
        } else {
          message.textContent = copy.noNotesToCopy || "Empty";
          setTimeout(() => removeNotification(false), 900);
        }
      });
    } catch (_error) {
      message.textContent = copy.buttonActionError || "Error";
      setTimeout(() => removeNotification(false), 1200);
    }
  };
  notification.appendChild(button);

  document.body.appendChild(notification);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      notification.style.opacity = "1";
    });
  });

  timeoutId = setTimeout(removeNotification, 3000);
  notification.onmouseenter = () => clearTimeout(timeoutId);
  notification.onmouseleave = () => {
    timeoutId = setTimeout(removeNotification, 3000);
  };
}


function showTinyMemoSaveError(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  Object.assign(notification.style, { position: "fixed", top: "20px", right: "20px", zIndex: "2147483647", background: "#7f1d1d", color: "white", padding: "12px", borderRadius: "6px", font: "14px sans-serif" });
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 6000);
}
