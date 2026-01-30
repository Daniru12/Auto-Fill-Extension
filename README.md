# Smart AutoFill — Beginner-friendly Guide ✅

**Smart AutoFill** is a small, hands-on browser extension (in `autofill/`) that demonstrates how to build a Chrome/Edge extension that auto-fills web forms. This README is written for new learners and includes step-by-step setup, a short code walkthrough, testing guidance, and exercises to practice.

---

## What you'll learn 💡
- How a Chrome Extension is structured (manifest, action, content scripts)
- How to inject code into web pages safely
- How to create a simple popup UI to trigger actions
- How to debug and test extensions locally

---

## Project structure 🔧
- `autofill/`
  - `manifest.json` — extension config and permissions
  - `content.js` — runs in web pages to find and fill form fields
  - `popup.html` — popup UI shown when clicking the extension icon
  - `popup.js` — popup logic (triggers autofill, stores presets)
  - `style.css` — popup styles
  - `icons/` — icons used for the extension

---

## Quick start — Load & run (5 minutes) ⚡️
1. Open Chrome or Edge and go to `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked** and select the `autofill` folder.
4. Pin the extension to the toolbar and click its icon to open the popup.
5. Open any page with a form (e.g., a login or signup page) and use the popup to trigger autofill.

> Tip: After editing extension files, click the reload icon on the extension card in `chrome://extensions` to load changes.

---

## How it works — high level 🔍
- `manifest.json` declares what the extension can do and which scripts run where. It requests permissions like `scripting` and `activeTab` to run code in the current tab.
- `content.js` is injected into pages (see `content_scripts` in the manifest). It finds input fields by name, id, or type and fills them with demo data.
- `popup.html` provides a small UI so the user can choose a preset or trigger autofill manually.
- `popup.js` sends a command to the current page (using `chrome.scripting.executeScript` or messaging) to run the autofill logic.

---

## Quick code walkthrough ✨
- content.js (purpose): find input fields and fill values
  - Key steps: select inputs (e.g., `document.querySelectorAll('input')`), match by `name` or `type`, and set `.value`.
- popup.js (purpose): collect preset data and ask the page to run autofill
  - Example flow: when user clicks "Fill", popup sends a script or message to inject the autofill function into the current tab.

If you'd like, I can add short inline comments in `content.js` and `popup.js` explaining each block.

---

## Debugging & testing 🐞
- Use DevTools on the page (right-click → Inspect) to check if inputs were filled.
- Open the popup, use `console.log` in `popup.js`, and inspect the popup by right-clicking the popup and selecting "Inspect".
- For content scripts, put `debugger;` or `console.log` statements and reload the extension.

---

## Exercises for learners (progressive) ✅
1. Add a preset for a fake user (name, email, password) and make it selectable in the popup.
2. Make autofill only target forms with a given CSS class (e.g., `.autofill-target`).
3. Store presets using `chrome.storage.local` and load them in the popup.
4. Add a toggle to enable/disable auto-filling automatically on page load for trusted sites.
5. Add basic validation to ensure password fields are not filled on insecure pages (practice defensive design).

These tasks help you incrementally add features and practice using the extension APIs.

---

## Testing checklist ✅
- [ ] Loads as an unpacked extension
- [ ] Popup opens and buttons respond
- [ ] Content script runs and fills inputs on several target pages
- [ ] No console errors in popup or content scripts

---

## Publishing (short note) 📦
To publish to the Chrome Web Store you'll need a developer account, prepare screenshots, provide a privacy policy (if you store data), and follow Chrome's publishing flow. For personal testing, keep using Load Unpacked.

---

## Contribute / Learn more 📚
- If you'd like, I can add inline comments, expand `content.js` with safe examples, or create a `CONTRIBUTING.md` with step-by-step tasks and test data.

---

**Ready for next step?** I can:
1. Add detailed inline comments to `content.js` and `popup.js` ✅
2. Add sample presets and a simple UI in the popup ✅
3. Create per-file READMEs or a CONTRIBUTING guide ✅

Pick one and I'll implement it.
