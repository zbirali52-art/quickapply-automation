// content.js - Core form detection and auto-fill engine

let currentProfile = typeof DEFAULT_PROFILE !== "undefined" ? DEFAULT_PROFILE : null;
let overlayInstance = null;
let detectedFieldsList = [];

// Initialize profile from chrome.storage.local
function loadProfile(callback) {
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["userProfile"], (result) => {
      if (result.userProfile) {
        currentProfile = result.userProfile;
      } else {
        currentProfile = DEFAULT_PROFILE;
        chrome.storage.local.set({ userProfile: DEFAULT_PROFILE });
      }
      if (callback) callback(currentProfile);
    });
  } else {
    currentProfile = DEFAULT_PROFILE;
    if (callback) callback(currentProfile);
  }
}

// React / Vue / Angular native setter helper with full event dispatch
function setNativeValue(element, value) {
  let prototype = window.HTMLInputElement.prototype;
  if (element instanceof HTMLTextAreaElement) {
    prototype = window.HTMLTextAreaElement.prototype;
  } else if (element instanceof HTMLSelectElement) {
    prototype = window.HTMLSelectElement.prototype;
  }

  const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
  if (descriptor && descriptor.set) {
    descriptor.set.call(element, value);
  } else {
    element.value = value;
  }

  element.dispatchEvent(new Event("focus", { bubbles: true }));
  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
  element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Enter" }));
  element.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "Enter" }));
  element.dispatchEvent(new Event("blur", { bubbles: true }));
}

// Smart deep label detection logic
function getElementLabel(el) {
  let labelText = "";

  // 1. Direct label with 'for' attribute
  if (el.id) {
    const labelEl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    if (labelEl) labelText += " " + labelEl.innerText;
  }

  // 2. Enclosing label tag
  const parentLabel = el.closest("label");
  if (parentLabel) {
    labelText += " " + parentLabel.innerText;
  }

  // 3. Look in parent wrappers (up to 4 levels) for preceding labels, spans, or divs
  let curr = el.parentElement;
  for (let depth = 0; depth < 4 && curr; depth++) {
    // Check previous siblings of this container
    let prev = curr.previousElementSibling;
    while (prev) {
      const text = (prev.innerText || prev.textContent || "").trim();
      if (text && text.length > 1 && text.length < 80) {
        labelText += " " + text;
        break;
      }
      prev = prev.previousElementSibling;
    }
    if (labelText) break;

    // Check for label-like children within container (that don't contain the input)
    const labelChild = curr.querySelector("label, .label, [class*='label'], [class*='title'], [class*='heading'], span, p");
    if (labelChild && !labelChild.contains(el) && labelChild !== el) {
      const text = (labelChild.innerText || labelChild.textContent || "").trim();
      if (text && text.length > 1 && text.length < 80) {
        labelText += " " + text;
        break;
      }
    }

    curr = curr.parentElement;
  }

  // 4. aria-label or aria-labelledby
  if (el.getAttribute("aria-label")) {
    labelText += " " + el.getAttribute("aria-label");
  }
  const ariaLabelledBy = el.getAttribute("aria-labelledby");
  if (ariaLabelledBy) {
    const labelledByEl = document.getElementById(ariaLabelledBy);
    if (labelledByEl) labelText += " " + (labelledByEl.innerText || labelledByEl.textContent);
  }

  // 5. Placeholder
  if (el.placeholder) {
    labelText += " " + el.placeholder;
  }

  // 6. Name and ID attributes
  if (el.name) labelText += " " + el.name;
  if (el.id) labelText += " " + el.id;

  return labelText.trim();
}

// Token match helper (ensures "tel" does NOT match "tell" or "intel")
function hasAttributeToken(attrString, targetToken) {
  if (!attrString) return false;
  const tokens = attrString.toLowerCase().split(/[^a-z0-9]+/);
  return tokens.includes(targetToken.toLowerCase());
}

// Match an input to a profile definition
function matchElement(el, profile) {
  if (!el || el.type === "hidden" || el.type === "submit" || el.type === "button") {
    return null;
  }

  const labelText = getElementLabel(el);
  const nameAttr = (el.getAttribute("name") || "").toLowerCase();
  const idAttr = (el.getAttribute("id") || "").toLowerCase();
  const placeholderAttr = (el.getAttribute("placeholder") || "").toLowerCase();
  const ariaLabel = (el.getAttribute("aria-label") || "").toLowerCase();

  // PASS 1: High-confidence label regex matching (Best match)
  if (labelText) {
    for (const def of FIELD_DEFINITIONS) {
      if (def.keywords) {
        for (const regex of def.keywords) {
          if (regex.test(labelText)) {
            const val = def.getValue(profile);
            if (val !== undefined && val !== null && val !== "") {
              return { element: el, def: def, label: def.label, val: val };
            }
          }
        }
      }
    }
  }

  // PASS 2: Attribute token matching (Only if no label match was found)
  for (const def of FIELD_DEFINITIONS) {
    let matched = false;

    if (def.attrKeywords) {
      for (const kw of def.attrKeywords) {
        if (
          hasAttributeToken(nameAttr, kw) ||
          hasAttributeToken(idAttr, kw) ||
          hasAttributeToken(placeholderAttr, kw) ||
          hasAttributeToken(ariaLabel, kw)
        ) {
          matched = true;
          break;
        }
      }
    }

    if (matched) {
      const val = def.getValue(profile);
      if (val !== undefined && val !== null && val !== "") {
        return { element: el, def: def, label: def.label, val: val };
      }
    }
  }

  // PASS 3: Input type matching
  if (el.type === "email") {
    return { element: el, def: FIELD_DEFINITIONS.find(d => d.key === "personal.email"), label: "Email", val: profile.personal.email };
  } else if (el.type === "tel") {
    return { element: el, def: FIELD_DEFINITIONS.find(d => d.key === "personal.phone"), label: "Phone", val: profile.personal.phone };
  }

  return null;
}

// Scan the DOM for detectable fields
function scanPage() {
  if (!currentProfile) return [];

  const matches = [];
  const visitedElements = new Set();

  const inputs = document.querySelectorAll(
    'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), select, textarea'
  );

  for (const input of inputs) {
    if (visitedElements.has(input)) continue;

    // Skip hidden elements
    const rect = input.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) continue;

    const match = matchElement(input, currentProfile);
    if (match) {
      matches.push(match);
      visitedElements.add(input);
    }
  }

  detectedFieldsList = matches;

  // Inform overlay
  if (overlayInstance) {
    overlayInstance.updateDetected(matches, currentProfile);
  }

  return matches;
}

// Fill a single field element
function fillField(el, value, labelName) {
  if (!el || value === undefined || value === null) return false;

  try {
    if (el.tagName === "SELECT") {
      const options = Array.from(el.options);
      const strVal = String(value).toLowerCase();
      let bestIndex = -1;

      for (let i = 0; i < options.length; i++) {
        const optText = options[i].textContent.trim().toLowerCase();
        const optVal = (options[i].value || "").toLowerCase();

        if (optText === strVal || optVal === strVal) {
          bestIndex = i;
          break;
        } else if (optText.includes(strVal) || strVal.includes(optText)) {
          if (bestIndex === -1 && optText.length > 2) {
            bestIndex = i;
          }
        }
      }

      if (bestIndex !== -1) {
        el.selectedIndex = bestIndex;
        setNativeValue(el, el.options[bestIndex].value);
      }
    } else if (el.type === "radio" || el.type === "checkbox") {
      const targetBool = String(value).toLowerCase() === "yes" || value === true;
      const elVal = (el.value || "").toLowerCase();
      const elLabel = getElementLabel(el).toLowerCase();

      if (
        (targetBool && (elVal === "yes" || elVal === "1" || elVal === "true" || elLabel.includes("yes"))) ||
        (!targetBool && (elVal === "no" || elVal === "0" || elVal === "false" || elLabel.includes("no")))
      ) {
        el.checked = true;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
    } else {
      // Normal input or textarea
      setNativeValue(el, value);
    }

    // Add highlight visual
    el.classList.add("quickapply-highlight");
    setTimeout(() => {
      el.classList.remove("quickapply-highlight");
    }, 4500);

    return true;
  } catch (err) {
    console.error("QuickApply error filling field:", err);
    return false;
  }
}

// Auto-fill all detected fields
function autoFillAll() {
  if (!currentProfile) return 0;

  let count = 0;
  const filledElements = new Set();

  const customFill = (el, val, label) => {
    if (filledElements.has(el)) return false;
    const ok = fillField(el, val, label);
    if (ok) filledElements.add(el);
    return ok;
  };

  // 1. First try platform-specific adapter
  for (const [key, adapter] of Object.entries(ATS_ADAPTERS)) {
    if (adapter.match && adapter.match()) {
      console.log(`[QuickApply] Using specialized adapter: ${adapter.name}`);
      const filled = adapter.fill(currentProfile, customFill);
      count += filled;
    }
  }

  // 2. Run generic scanner on remaining fields
  const matches = scanPage();
  for (const match of matches) {
    if (!filledElements.has(match.element)) {
      if (fillField(match.element, match.val, match.label)) {
        filledElements.add(match.element);
        count++;
      }
    }
  }

  return count;
}

// Highlight fields for visual review
function highlightFields() {
  const matches = scanPage();
  for (const match of matches) {
    match.element.classList.add("quickapply-highlight");
  }
  setTimeout(() => {
    for (const match of matches) {
      match.element.classList.remove("quickapply-highlight");
    }
  }, 5000);
}

// Set up MutationObserver to re-scan on dynamic page updates
let debounceTimer = null;
function setupObserver() {
  const observer = new MutationObserver(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      scanPage();
    }, 600);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Listen for messages from background/popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fillPage") {
    const filledCount = autoFillAll();
    sendResponse({ success: true, count: filledCount });
  } else if (request.action === "highlightPage") {
    highlightFields();
    sendResponse({ success: true, count: detectedFieldsList.length });
  } else if (request.action === "getScanStatus") {
    const matches = scanPage();
    sendResponse({
      count: matches.length,
      matches: matches.map(m => ({ label: m.label, val: m.val }))
    });
  } else if (request.action === "profileUpdated") {
    loadProfile(() => {
      scanPage();
    });
    sendResponse({ success: true });
  }
  return true;
});

// Bootstrapping
window.addEventListener("load", () => {
  loadProfile((profile) => {
    overlayInstance = new QuickApplyOverlay(autoFillAll, highlightFields);
    scanPage();
    setupObserver();
  });
});

if (document.readyState === "complete" || document.readyState === "interactive") {
  loadProfile((profile) => {
    if (!overlayInstance) {
      overlayInstance = new QuickApplyOverlay(autoFillAll, highlightFields);
      scanPage();
      setupObserver();
    }
  });
}
