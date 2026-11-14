# ⚡ QuickApply — ATS Job Application Automation Extension

QuickApply is an intelligent browser extension engineered to automate repetitive job application workflows across major Applicant Tracking Systems (ATS) including Greenhouse, Lever, Workday, and standard job portal forms.

---

## 🎯 Architecture & Components

- **Intelligent Field Mapping (`field-mappings.js`)**: Matches input fields, labels, and placeholders to user profile attributes using fuzzy matching and heuristic patterns.
- **ATS Adapters (`ats-adapters.js`)**: Dedicated adapters tailored for the DOM quirks of Greenhouse, Lever, Workday, and custom career portals.
- **In-Page Overlay (`overlay.js`, `overlay.css`)**: Non-intrusive HUD enabling 1-click auto-fill, resume attachment, and field verification.
- **Default Profile Engine (`default-profile.js`)**: Secure local storage of profile details, education, work history, social links, and custom answers.
- **Options & Custom Profiles (`options.html`, `options.js`)**: Full settings UI to manage multiple application personas.
- **Test Sandbox (`test-application.html`)**: Local mock application form to verify and regression-test field auto-filling offline.

---

## 📦 Installation

1. Open Chrome / Brave at `chrome://extensions/`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this directory.
4. Open any job application or test locally with `test-application.html`.
