@CONTEXT.md

## Working rules
- Edit payloads in `bookmarklets/`. If a readable version exists in `src/`, update both.
- Never hand-edit `downloaders/*.js`. Edit `downloaders/_generate.js`, then run `node downloaders/_generate.js`.
- Run `node .scripts/check-bookmarklets.js` from the repo root before every commit.
- Never edit `archive/`. Do not read `archive/a11y-tools-mirror.html` (19 MB).
- This repo is public: no real email addresses, tokens or account data. Use `you@example.com`.

## Known issues (found 2026-12-25, not fixed)
1. 49 of the 85 older payloads crashed on sites that enforce Trusted Types, such as YouTube, because they assign strings to `innerHTML`. Creating a `trustedTypes` policy fixed the YouTube downloader in a test. All 13 downloaders share the template in `_generate.js`. The 14 payloads added on 2026-12-25 were not part of that test.
2. `twitchclipdownloader.com` in `_generate.js` redirects to an unrelated site: remove it. `scdler.com` is now a different product.
3. `11-dark-mode/reader-mode-1.js`: a second click leaves the page blank instead of restoring it.
4. `index.html` shows only 8 bookmarklets.
5. `src/_wip/pdf-folder-downloader.js` does not work: its loop uses `f`, which is never defined. It should loop over the item list of each module.
6. There are near-duplicates to merge: dark mode, force copy, QR code, translate.
