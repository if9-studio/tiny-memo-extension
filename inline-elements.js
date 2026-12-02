// Shared DOM elements and notifications for inline controls.
(() => {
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

  globalThis.TinyMemoInlineElements = { createSelectionButton, createHoverIcon, showTtsErrorNotification };
})();
