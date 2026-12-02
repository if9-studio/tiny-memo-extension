// Loaded before the delegated content-script handlers in the extension's isolated world.
(() => {
  globalThis.createTinyMemoInlineControls = function ({ t, handleMemoButtonClick, handleTtsButtonClick }) {
    let memoButton = null;
    let ttsButton = null;
    let hoverMemoIcon = null;
    let hoverTtsIcon = null;

    const SELECTION_BUTTON_ID = "tiny-memo-selection-button";
    const SELECTION_TTS_BUTTON_ID = "tiny-memo-selection-tts-button";
    const HOVER_MEMO_ICON_ID = "tiny-memo-hover-memo-icon";
    const HOVER_TTS_ICON_ID = "tiny-memo-hover-tts-icon";
    const HOVER_CONTAINER_CLASS = "tiny-memo-hover-container";

    const ADD_NOTE_ICON_SVG = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="12" y1="18" x2="12" y2="12"></line>
        <line x1="9" y1="15" x2="15" y2="15"></line>
      </svg>`;

    const PLAY_TTS_ICON_SVG = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>`;


    let lastHoveredElement = null;
    let previousPosition = null;
    let hideHoverIconsTimeout = null;
    let iconsContainer = null;

    function applyInlineTranslations() {
      if (memoButton) {
        memoButton.textContent = t("inline.addToMemo");
        memoButton.setAttribute("aria-label", t("inline.addToMemo"));
      }
      if (ttsButton) {
        ttsButton.textContent = t("inline.playVoice");
        ttsButton.setAttribute("aria-label", t("inline.playVoice"));
      }
      if (hoverMemoIcon) {
        hoverMemoIcon.title = t("inline.addToMemo");
        hoverMemoIcon.setAttribute("aria-label", t("inline.addToMemo"));
      }
      if (hoverTtsIcon) {
        hoverTtsIcon.title = t("inline.playVoice");
        hoverTtsIcon.setAttribute("aria-label", t("inline.playVoice"));
      }
    }

    function createSelectionButton(id, text, borderColor) {
      const button = document.createElement("button");
      button.type = "button";
      button.id = id;
      button.textContent = text;
      button.setAttribute("aria-label", text);
      Object.assign(button.style, {
        position: "absolute",
        zIndex: "2147483646",
        backgroundColor: "#282c34",
        color: "white",
        border: `1px solid ${borderColor}`,
        borderRadius: "4px",
        padding: "5px 8px",
        fontSize: "12px",
        fontWeight: "500",
        cursor: "pointer",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        display: "none",
        whiteSpace: "nowrap",
      });
      document.body.appendChild(button);
      return button;
    }

    function createIconsContainer() {
      if (iconsContainer) return iconsContainer;

      const container = document.createElement("span");
      container.className = HOVER_CONTAINER_CLASS;
      container.dataset.tinyMemoContainer = "true";
      Object.assign(container.style, {
        display: "inline-block",
        position: "absolute",
        zIndex: "2147483646",
        backgroundColor: "rgba(0,0,0,0.2)",
        borderRadius: "4px",
        padding: "2px 4px",
        right: "10px",
        top: "0",
        verticalAlign: "middle",
        lineHeight: "1",
        pointerEvents: "auto",
      });

      container.addEventListener("mouseenter", () => {
        clearTimeout(hideHoverIconsTimeout);
      });

      container.addEventListener("mouseleave", () => {
        if (lastHoveredElement) {
          scheduleHideHoverIcons();
        }
      });

      iconsContainer = container;
      return container;
    }

    function createHoverIcon(id, svgIcon, label) {
      const iconSpan = document.createElement("span");
      iconSpan.id = id;
      iconSpan.innerHTML = svgIcon;
      iconSpan.title = label;
      iconSpan.setAttribute("role", "button");
      iconSpan.setAttribute("aria-label", label);
      iconSpan.dataset.tinyMemoIcon = "true";
      Object.assign(iconSpan.style, {
        cursor: "pointer",
        marginLeft: "4px",
        marginRight: "4px",
        verticalAlign: "middle",
        display: "inline-block",
        lineHeight: "1",
        padding: "2px",
      });
      return iconSpan;
    }

    function getSelectionMemoButton() {
      if (!memoButton?.isConnected) {
        memoButton = createSelectionButton(SELECTION_BUTTON_ID, t("inline.addToMemo"), "#4CAF50");
        memoButton.addEventListener("click", (event) => handleMemoButtonClick(event, window.getSelection().toString().trim(), true));
      }
      return memoButton;
    }

    function getSelectionTtsButton() {
      if (!ttsButton?.isConnected) {
        ttsButton = createSelectionButton(SELECTION_TTS_BUTTON_ID, t("inline.playVoice"), "#4285f4");
        ttsButton.addEventListener("click", (event) => handleTtsButtonClick(event, window.getSelection().toString().trim()));
      }
      return ttsButton;
    }

    function getHoverMemoIcon() {
      if (!hoverMemoIcon) {
        hoverMemoIcon = createHoverIcon(HOVER_MEMO_ICON_ID, ADD_NOTE_ICON_SVG, t("inline.addToMemo"));
        hoverMemoIcon.addEventListener("click", (event) => {
          if (lastHoveredElement) {
            handleMemoButtonClick(event, lastHoveredElement.innerText.trim(), false);
          }
        });
      }
      return hoverMemoIcon;
    }

    function getHoverTtsIcon() {
      if (!hoverTtsIcon) {
        hoverTtsIcon = createHoverIcon(HOVER_TTS_ICON_ID, PLAY_TTS_ICON_SVG, t("inline.playVoice"));
        hoverTtsIcon.addEventListener("click", (event) => {
          if (lastHoveredElement) {
            handleTtsButtonClick(event, lastHoveredElement.innerText.trim());
          }
        });
      }
      return hoverTtsIcon;
    }

    function showSelectionButtons(x, y) {
      const mButton = getSelectionMemoButton();
      const tButton = getSelectionTtsButton();
      mButton.style.left = `${x + 5}px`;
      mButton.style.top = `${y + window.scrollY - 5}px`;
      mButton.style.display = "block";

      const memoWidth = mButton.getBoundingClientRect().width;
      tButton.style.left = `${x + 15 + memoWidth}px`;
      tButton.style.top = `${y + window.scrollY - 5}px`;
      tButton.style.display = "block";
    }

    function hideSelectionButtons() {
      if (memoButton && memoButton.style.display !== "none") memoButton.style.display = "none";
      if (ttsButton && ttsButton.style.display !== "none") ttsButton.style.display = "none";
    }

    function showHoverIcons(element) {
      if (!element?.isConnected) return;
      clearTimeout(hideHoverIconsTimeout);
      if (lastHoveredElement === element && iconsContainer?.parentElement === element) return;
      hideHoverIcons();
      lastHoveredElement = element;
      const container = createIconsContainer();
      container.append(getHoverMemoIcon(), getHoverTtsIcon());
      if (window.getComputedStyle(element).position === "static") {
        previousPosition = element.style.position;
        element.style.position = "relative";
      }
      element.appendChild(container);
    }

    function scheduleHideHoverIcons() {
      clearTimeout(hideHoverIconsTimeout);
      hideHoverIconsTimeout = setTimeout(hideHoverIcons, 500);
    }

    function hideHoverIcons() {
      clearTimeout(hideHoverIconsTimeout);
      iconsContainer?.remove();
      if (previousPosition !== null && lastHoveredElement?.style.position === "relative") {
        lastHoveredElement.style.position = previousPosition;
      }
      previousPosition = null;
      lastHoveredElement = null;
    }

    function isOwnControl(target) {
      if (!target) return false;
      return Boolean(
        target.dataset?.tinyMemoIcon ||
          target.dataset?.tinyMemoContainer ||
          target.closest?.(`[data-tiny-memo-icon="true"]`) ||
          target.closest?.(`.${HOVER_CONTAINER_CLASS}`) ||
          target === memoButton || target === ttsButton
      );
    }

    function showTtsErrorNotification(errorMessage) {
      const existingNotification = document.getElementById("tiny-memo-tts-error");
      if (existingNotification) existingNotification.remove();

      const notification = document.createElement("div");
      notification.id = "tiny-memo-tts-error";
      Object.assign(notification.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        backgroundColor: "rgba(220, 53, 69, 0.9)",
        color: "#FFFFFF",
        padding: "12px 16px",
        borderRadius: "6px",
        zIndex: "2147483647",
        fontFamily: "sans-serif",
        fontSize: "14px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
        opacity: "0",
        transition: "opacity 0.3s ease-in-out",
        maxWidth: "300px",
      });

      const message = document.createElement("span");
      message.textContent = errorMessage;
      notification.appendChild(message);
      document.body.appendChild(notification);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          notification.style.opacity = "1";
        });
      });

      const timeoutId = setTimeout(() => {
        notification.style.opacity = "0";
        setTimeout(() => {
          if (notification.parentNode) notification.parentNode.removeChild(notification);
        }, 300);
      }, 3000);

      notification.onmouseenter = () => clearTimeout(timeoutId);
      notification.onmouseleave = () => {
        setTimeout(() => {
          notification.style.opacity = "0";
          setTimeout(() => {
            if (notification.parentNode) notification.parentNode.removeChild(notification);
          }, 300);
        }, 1500);
      };
    }

    return {
      applyInlineTranslations, showSelectionButtons, hideSelectionButtons, showHoverIcons,
      hideHoverIcons, scheduleHideHoverIcons, isOwnControl, showTtsErrorNotification,
      keepHoverVisible: () => clearTimeout(hideHoverIconsTimeout),
      hoverElement: () => lastHoveredElement,
      selectionVisible: () => memoButton?.style.display === "block" || ttsButton?.style.display === "block",
    };
  };
})();
