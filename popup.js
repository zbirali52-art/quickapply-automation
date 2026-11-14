// popup.js - Controller for QuickApply popup UI

document.addEventListener("DOMContentLoaded", () => {
  const userNameEl = document.getElementById("user-name");
  const userMetaEl = document.getElementById("user-meta");
  const pageStatusEl = document.getElementById("page-status");
  const detectionCountEl = document.getElementById("detection-count");
  const fieldPreviewListEl = document.getElementById("field-preview-list");
  const btnAutofill = document.getElementById("btn-autofill");
  const btnHighlight = document.getElementById("btn-highlight");
  const btnOptions = document.getElementById("btn-options");
  const feedbackMsg = document.getElementById("feedback-msg");

  function showFeedback(text, type = "success") {
    feedbackMsg.textContent = text;
    feedbackMsg.className = `feedback-msg show ${type}`;
    setTimeout(() => {
      feedbackMsg.className = "feedback-msg";
    }, 3500);
  }

  // 1. Load active profile
  chrome.storage.local.get(["userProfile"], (result) => {
    const profile = result.userProfile || (typeof DEFAULT_PROFILE !== "undefined" ? DEFAULT_PROFILE : null);
    if (profile && profile.personal) {
      userNameEl.textContent = profile.personal.fullName || `${profile.personal.firstName} ${profile.personal.lastName}`;
      userMetaEl.textContent = `📞 ${profile.personal.phone || '7977231602'} • ${profile.personal.email}`;
    }
  });

  // 2. Query active tab & inspect fields
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs || tabs.length === 0) return;
    const activeTab = tabs[0];

    // Cannot run on chrome:// or restricted URLs
    if (activeTab.url && (activeTab.url.startsWith("chrome://") || activeTab.url.startsWith("edge://") || activeTab.url.startsWith("chrome-extension://"))) {
      pageStatusEl.textContent = "Inactive";
      detectionCountEl.textContent = "Open a job portal page to use QuickApply.";
      btnAutofill.disabled = true;
      btnHighlight.disabled = true;
      return;
    }

    chrome.tabs.sendMessage(activeTab.id, { action: "getScanStatus" }, (response) => {
      if (chrome.runtime.lastError || !response) {
        pageStatusEl.textContent = "Ready";
        detectionCountEl.textContent = "Ready to scan. Click below to fill.";
        return;
      }

      pageStatusEl.textContent = "Active";
      pageStatusEl.classList.add("active");

      const count = response.count || 0;
      detectionCountEl.textContent = `${count} field${count === 1 ? '' : 's'} detected on page`;

      fieldPreviewListEl.innerHTML = "";
      if (response.matches && response.matches.length > 0) {
        response.matches.slice(0, 6).forEach((m) => {
          const item = document.createElement("div");
          item.className = "preview-pill";
          item.innerHTML = `
            <span class="preview-field">${m.label}</span>
            <span class="preview-val">${m.val}</span>
          `;
          fieldPreviewListEl.appendChild(item);
        });

        if (response.matches.length > 6) {
          const extra = document.createElement("div");
          extra.style.fontSize = "11px";
          extra.style.color = "#64748b";
          extra.style.textAlign = "center";
          extra.style.marginTop = "4px";
          extra.textContent = `+ ${response.matches.length - 6} more fields`;
          fieldPreviewListEl.appendChild(extra);
        }
      } else {
        fieldPreviewListEl.innerHTML = `
          <div style="font-size: 11px; color: #94a3b8; text-align: center; padding: 6px 0;">
            No standard job form fields found yet.
          </div>
        `;
      }
    });

    // 3. Auto-fill button click
    btnAutofill.addEventListener("click", () => {
      btnAutofill.disabled = true;
      btnAutofill.textContent = "Filling...";

      chrome.tabs.sendMessage(activeTab.id, { action: "fillPage" }, (res) => {
        btnAutofill.disabled = false;
        btnAutofill.innerHTML = "<span>🚀</span><span>Auto-Fill Page</span>";

        if (chrome.runtime.lastError || !res) {
          showFeedback("Please refresh the job page or try again.", "info");
        } else {
          showFeedback(`Success! Auto-filled ${res.count} fields with Zabir's profile!`, "success");
        }
      });
    });

    // 4. Highlight button click
    btnHighlight.addEventListener("click", () => {
      chrome.tabs.sendMessage(activeTab.id, { action: "highlightPage" }, (res) => {
        showFeedback("Highlighted form fields on page!", "info");
      });
    });
  });

  // 5. Options button click
  btnOptions.addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });
});
