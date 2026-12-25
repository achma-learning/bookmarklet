@CONTEXT.md

## Working rules
- Edit payloads in `bookmarklets/`. If a readable version exists in `src/`, update both.
- Never hand-edit `downloaders/*.js`. Edit `downloaders/_generate.js`, then run `node downloaders/_generate.js`.
- Run `node .scripts/check-bookmarklets.js` from the repo root before every commit.
- Never edit `archive/`. Do not read `archive/a11y-tools-mirror.html` (19 MB).
- This repo is public: no real email addresses, tokens or account data. Use `you@example.com`.
- To change the website or the userscript, edit `data/tools.js`. After any change to it or to a listed payload, run `node .scripts/build-userscript.js`. Never hand-edit `bookmarklet-aio.user.js`.
- Never assign a plain string to `innerHTML`, `document.write` or `script.src`: use the `bk` Trusted Types policy (see `CONTEXT.md` section 6).

## Known issues
1. `src/_wip/pdf-folder-downloader.js` does not work: its loop uses `f`, which is never defined. It should loop over the item list of each module.
2. There are near-duplicates to merge: dark mode, force copy, QR code, translate.
3. `06-downloader-legacy/` still crashes on strict sites. Use `downloaders/` instead.
4. Download services die often. Re-check them before trusting the lists in `downloaders/_generate.js`.
5. `08-ocr/4.js` contains an OCR.space API key and is not on the website.
