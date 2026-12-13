# Pennywise — the standalone app

Double-click `index.html`, or open it in any browser (Chrome, Firefox, Edge, Safari).
It works fully offline: every file it needs is in this folder.

- All of her data stays in that browser, on that device. Nothing is sent anywhere.
- The data belongs to the browser: Chrome and Firefox keep separate copies, and clearing the
  browser's site data deletes it. Inside the app, الإعدادات → البيانات → نسخة احتياطية shows a
  backup text to keep somewhere safe, and استرجاع نسخة puts it back.
- The PIN is a screen lock kept in that browser's storage, not encryption.

Files: `index.html`, `main.js` (the compiled app), `main.css`, `standalone-bridge.js`, `assets/` (fonts and the mascot).
