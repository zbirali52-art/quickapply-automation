# quickapply-automation

QuickApply — Intelligent ATS job application auto-fill browser extension for Greenhouse, Lever, and Workday.

![CI](https://github.com/zbirali52-art/quickapply-automation/actions/workflows/ci.yml/badge.svg) ![License](https://img.shields.io/badge/License-MIT-yellow.svg) ![Stack](https://img.shields.io/badge/Stack-Browser%20Extension%20%28Manifest%20V3%29-blue)

## Problem & Use Case

QuickApply — Intelligent ATS job application auto-fill browser extension for Greenhouse, Lever, and Workday. Built and maintained by `zbirali52-art` as a focused, production-oriented tool — see the architecture and original notes below for the exact workflow it serves.

## Architecture & Features

- `.env.example`
- `.github`
- `.gitignore`
- `LICENSE`
- `README.md`
- `ats-adapters.js`
- `background.js`

```mermaid
flowchart LR
    User[User / Operator]
    envexample[.env.example]
    github[.github]
    gitignore[.gitignore]
    LICENSE[LICENSE]
    READMEmd[README.md]
    atsadaptersjs[ats-adapters.js]
    backgroundjs[background.js]
    User --> envexample
    envexample --> github
    github --> gitignore
    gitignore --> LICENSE
    LICENSE --> READMEmd
    READMEmd --> atsadaptersjs
    atsadaptersjs --> backgroundjs
```

## Tech Stack & Project Structure

- **Primary stack:** Browser Extension (Manifest V3)
- **License:** MIT

```
.github/
  workflows/
    ci.yml
icons/
  icon128.png
  icon16.png
  icon32.png
  icon48.png
tests/
  structure.test.mjs
.env.example
.gitignore
ats-adapters.js
background.js
content.js
default-profile.js
field-mappings.js
launch_test.sh
LICENSE
manifest.json
options.css
options.html
options.js
overlay.css
overlay.js
popup.css
popup.html
popup.js
README.md
test-application.html
```

## Quick Start

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. Reload the extension after any code change (no build step).

```bash
node --test tests/   # validate manifest + JS syntax
```

## Configuration

All configuration is via environment variables. Copy `.env.example` to `.env` and fill in values — real secrets are never committed.

## Roadmap / Security Notes

- Keep dependencies pinned and environment-variable driven; rotate any credential that was ever committed.
- Run the test suite and CI on every change; keep entrypoints (`index.html`, `manifest.json`, deployment configs) intact.


## Original Project Documentation

# quickapply-automation

QuickApply — Intelligent ATS job application auto-fill browser extension for Greenhouse, Lever, and Workday.

![CI](https://github.com/zbirali52-art/quickapply-automation/actions/workflows/ci.yml/badge.svg) ![License](https://img.shields.io/badge/License-MIT-yellow.svg) ![Stack](https://img.shields.io/badge/Stack-Browser%20Extension%20%28Manifest%20V3%29-blue)

## Problem & Use Case

QuickApply — Intelligent ATS job application auto-fill browser extension for Greenhouse, Lever, and Workday. Built and maintained by `zbirali52-art` as a focused, production-oriented tool — see the architecture and original notes below for the exact workflow it serves.

## Architecture & Features

- `.env.example`
- `.github`
- `.gitignore`
- `LICENSE`
- `README.md`
- `ats-adapters.js`
- `background.js`

```mermaid
flowchart LR
    User[User / Operator]
    envexample[.env.example]
    github[.github]
    gitignore[.gitignore]
    LICENSE[LICENSE]
    READMEmd[README.md]
    atsadaptersjs[ats-adapters.js]
    backgroundjs[background.js]
    User --> envexample
    envexample --> github
    github --> gitignore
    gitignore --> LICENSE
    LICENSE --> READMEmd
    READMEmd --> atsadaptersjs
    atsadaptersjs --> backgroundjs
```

## Tech Stack & Project Structure

- **Primary stack:** Browser Extension (Manifest V3)
- **License:** MIT

```
.github/
  workflows/
    ci.yml
icons/
  icon128.png
  icon16.png
  icon32.png
  icon48.png
.env.example
.gitignore
ats-adapters.js
background.js
content.js
default-profile.js
field-mappings.js
launch_test.sh
LICENSE
manifest.json
options.css
options.html
options.js
overlay.css
overlay.js
popup.css
popup.html
popup.js
README.md
test-application.html
```

## Quick Start

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. Reload the extension after any code change (no build step).

```bash
node --test tests/   # validate manifest + JS syntax
```

## Configuration

All configuration is via environment variables. Copy `.env.example` to `.env` and fill in values — real secrets are never committed.

## Roadmap / Security Notes

- Keep dependencies pinned and environment-variable driven; rotate any credential that was ever committed.
- Run the test suite and CI on every change; keep entrypoints (`index.html`, `manifest.json`, deployment configs) intact.


## Original Project Documentation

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
