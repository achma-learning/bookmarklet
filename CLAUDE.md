@CONTEXT.md

## Working rules
- Edit payloads in `bookmarklets/`. If a readable version exists in `src/`, update both.
- Never hand-edit `downloaders/*.js`. Edit `downloaders/_generate.js`, then run `node downloaders/_generate.js`.
- Run `node .scripts/check-bookmarklets.js` from the repo root before every commit.
- Never edit `archive/`. Do not read `archive/a11y-tools-mirror.html` (19 MB).
- This repo is public: no real email addresses, tokens or account data. Use `you@example.com`.
- To change the website, edit `data/tools.js` only. Keep it minimal (see `CONTEXT.md` section 6).
- Never assign a plain string to `innerHTML`, `document.write` or `script.src`: use the `bk` Trusted Types policy (see `CONTEXT.md` section 6).

## Known issues
1. `src/_wip/pdf-folder-downloader.js` does not work: its loop uses `f`, which is never defined. It should loop over the item list of each module.
2. There are near-duplicates to merge: dark mode, force copy, QR code, translate.
3. `06-downloader-legacy/` still crashes on strict sites. Use `downloaders/` instead.
4. Several download services may be dead: see `CONTEXT.md` section 7.
