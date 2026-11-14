// overlay.js - Floating in-page widget for QuickApply

class QuickApplyOverlay {
  constructor(onFillCallback, onHighlightCallback) {
    this.onFill = onFillCallback;
    this.onHighlight = onHighlightCallback;
    this.root = null;
    this.isOpen = false;
    this.detectedMatches = [];
    this.init();
  }

  init() {
    // Avoid double injection
    if (document.getElementById("quickapply-fab-root")) return;

    this.root = document.createElement("div");
    this.root.id = "quickapply-fab-root";
    document.body.appendChild(this.root);
  }

  updateDetected(matches, profile) {
    this.detectedMatches = matches;
    this.profile = profile;
    this.render();
  }

  showToast(message, type = "success") {
    const existing = document.querySelector(".qa-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "qa-toast";
    toast.innerHTML = `
      <span>${type === "success" ? "✅" : "ℹ️"}</span>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-10px)";
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  render() {
    if (!this.root) return;

    const count = this.detectedMatches.length;
    if (count === 0 && !this.isOpen) {
      this.root.innerHTML = "";
      return;
    }

    const userName = this.profile?.personal?.firstName ? `${this.profile.personal.firstName} ${this.profile.personal.lastName}` : "Zabir Ali";

    this.root.innerHTML = `
      ${this.isOpen ? `
        <div class="qa-card">
          <div class="qa-card-header">
            <div>
              <div class="qa-card-title">⚡ QuickApply Assistant</div>
              <div class="qa-card-user">Active Profile: ${userName}</div>
            </div>
            <button class="qa-close-btn" id="qa-btn-close">×</button>
          </div>
          <div class="qa-card-body">
            <div class="qa-section-title">Detected Fields (${count})</div>
            <div class="qa-field-list">
              ${this.detectedMatches.map(m => `
                <div class="qa-field-item">
                  <span class="qa-field-name" title="${m.label}">${m.label}</span>
                  <span class="qa-field-val" title="${m.val}">${m.val || '—'}</span>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="qa-card-footer">
            <button class="qa-action-btn-primary" id="qa-btn-fill">
              🚀 Fill ${count} Fields Now
            </button>
            <div class="qa-action-row">
              <button class="qa-action-btn-secondary" id="qa-btn-highlight">
                👁️ Highlight
              </button>
              <button class="qa-action-btn-secondary" id="qa-btn-options">
                ⚙️ Profile
              </button>
            </div>
          </div>
        </div>
      ` : ""}

      <button class="qa-fab-btn" id="qa-btn-fab" title="QuickApply Form Filler">
        <span>⚡ QuickApply</span>
        ${count > 0 ? `<span class="qa-badge">${count}</span>` : ""}
      </button>
    `;

    // Event listeners
    const fab = this.root.querySelector("#qa-btn-fab");
    if (fab) {
      fab.addEventListener("click", () => {
        this.isOpen = !this.isOpen;
        this.render();
      });
    }

    const closeBtn = this.root.querySelector("#qa-btn-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        this.isOpen = false;
        this.render();
      });
    }

    const fillBtn = this.root.querySelector("#qa-btn-fill");
    if (fillBtn) {
      fillBtn.addEventListener("click", () => {
        if (this.onFill) {
          const filled = this.onFill();
          this.showToast(`Auto-filled ${filled} fields with Zabir's profile!`);
          this.isOpen = false;
          this.render();
        }
      });
    }

    const highlightBtn = this.root.querySelector("#qa-btn-highlight");
    if (highlightBtn) {
      highlightBtn.addEventListener("click", () => {
        if (this.onHighlight) {
          this.onHighlight();
          this.showToast("Highlighted detectable fields on page!");
        }
      });
    }

    const optionsBtn = this.root.querySelector("#qa-btn-options");
    if (optionsBtn) {
      optionsBtn.addEventListener("click", () => {
        chrome.runtime.sendMessage({ action: "openOptions" });
      });
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QuickApplyOverlay };
}
