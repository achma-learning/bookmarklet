/*
 * This list IS the website, and the source of bookmarklet-aio.user.js.
 *
 *   Add a tool      copy a block, then change file, name, about and tags
 *   Remove a tool   delete its block (the .js file stays in the repo)
 *   Reorder         move the block: the page follows this order
 *   Tags            any word works; a new tag gets its own button on the page
 *   also            optional: other versions of the same tool, "label: file"
 *
 * After an edit, run:  node .scripts/build-userscript.js
 *                      node .scripts/check-bookmarklets.js
 */
const TOOLS = [
  { file: 'bookmarklets/02-force-copy/force-copy.js', name: 'Force copy', tags: ['favorite', 'text'],
    about: 'Select, copy and right-click on pages that block it',
    also: {
      'Light': 'bookmarklets/02-force-copy/force-copy-select-text-first-with-ctrl-a-then-use-bookmarklet-then-use-ctrl-c.js',
      'Light with cut': 'bookmarklets/02-force-copy/force-copy-donf-cu-with-paste-github-repo.js',
      'Classic': 'bookmarklets/02-force-copy/force-copy-superuser-question-919625.js',
      'Remove scripts': 'bookmarklets/02-force-copy/disable-javascript-on-page-to-allow-copy.js',
    } },
  { file: 'bookmarklets/03-translate/translate-page-to-un-launage-bk.js', name: 'Translate', tags: ['favorite', 'text'],
    about: 'Open this page in another language',
    also: {
      'All in one': 'bookmarklets/03-translate/translate-aio.js',
      '3 languages': 'bookmarklets/03-translate/translate-3-main.js',
      'UN languages': 'bookmarklets/03-translate/translate-page-to-un-launage-bk-1.js',
      'Type a code': 'bookmarklets/03-translate/translate-page-old.js',
    } },
  { file: 'downloaders/universal.js', name: 'Download video', tags: ['favorite', 'download'],
    about: 'Download the video on this page, from most sites' },
  { file: 'bookmarklets/08-ocr/local-ocr-bk.js', name: 'Image to text', tags: ['favorite', 'text', 'images'],
    about: 'Read the text inside an image, on your own computer',
    also: { 'Simple': 'bookmarklets/08-ocr/a.js' } },
  { file: 'bookmarklets/11-dark-mode/dark-mode-5.js', name: 'Dark mode', tags: ['favorite', 'reading'],
    about: 'Turn any page black; click again to undo',
    also: {
      'Soft': 'bookmarklets/11-dark-mode/dark-mode-1.js',
      'Gray': 'bookmarklets/11-dark-mode/dark-mode-2.js',
      'Gray 2': 'bookmarklets/11-dark-mode/dark-mode-3.js',
      'One way': 'bookmarklets/11-dark-mode/dark-mode.js',
    } },
  { file: 'bookmarklets/04-qr-code/qr-code-interactive-bk.js', name: 'QR code', tags: ['favorite', 'links'],
    about: 'Send this page to your phone',
    also: {
      'Styled': 'bookmarklets/04-qr-code/qr-code-beautifule.js',
      'Classic': 'bookmarklets/04-qr-code/qr-code-interactive-old.js',
      'PNG on page': 'bookmarklets/04-qr-code/qr-code-inside-png.js',
      'SVG on page': 'bookmarklets/04-qr-code/qr-code-inside-svg.js',
      'PNG in new tab': 'bookmarklets/04-qr-code/qr-code-newtab-png.js',
      'SVG in new tab': 'bookmarklets/04-qr-code/qr-code-newtab-svg.js',
    } },
  { file: 'bookmarklets/01-tips/tip.js', name: 'Browser tips', tags: ['extra'],
    about: 'Shortcuts to find and run your bookmarklets faster' },

  { file: 'bookmarklets/11-dark-mode/reader-mode-1.js', name: 'Reader mode', tags: ['reading'],
    about: 'Only the article, on a calm background' },
  { file: 'bookmarklets/14-misc/advertisement-remover.js', name: 'Remove ads', tags: ['reading'],
    about: 'Delete common ad blocks from the page',
    also: { 'Version 2': 'bookmarklets/09-privacy/adblock-devbubaa.js' } },
  { file: 'bookmarklets/01-tips/papyrusme.js', name: 'Papyrus font', tags: ['extra'],
    about: 'Put the whole page in Papyrus' },

  { file: 'bookmarklets/05-edit-page/edit-page-bk.js', name: 'Edit page', tags: ['edit'],
    about: 'Type anywhere on the page',
    also: {
      'With indicator': 'bookmarklets/05-edit-page/edit-page-with-visual-indicator.js',
      'With toolbar': 'bookmarklets/05-edit-page/full-featured-version-recommended.js',
    } },
  { file: 'bookmarklets/05-edit-page/export-full-clone.js', name: 'Edit and export', tags: ['edit', 'download'],
    about: 'Edit the page, then save it as an HTML file',
    also: {
      'More options': 'bookmarklets/05-edit-page/advanced-version-with-options.js',
      'Export only': 'bookmarklets/05-edit-page/export-edited.js',
      'One-click export': 'bookmarklets/05-edit-page/mega-export.js',
    } },
  { file: 'bookmarklets/14-misc/full-page-screenshot.js', name: 'Print or PDF', tags: ['download'],
    about: 'Save the page as a PDF' },
  { file: 'bookmarklets/13-remove-media/restore-rightclick.js', name: 'Right-click', tags: ['text'],
    about: 'Bring back the right-click menu' },

  { file: 'bookmarklets/12-extractor/list-all.js', name: 'Get links', tags: ['links'],
    about: 'List, filter and copy every link on the page',
    also: {
      'With preview': 'bookmarklets/12-extractor/extractor.js',
      'With statistics': 'bookmarklets/12-extractor/url-list-2-bk.js',
      'Internal or external': 'bookmarklets/12-extractor/url-list.js',
      'By type': 'bookmarklets/12-extractor/advanced-filter-by-type.js',
      'Quick': 'bookmarklets/12-extractor/advanced-extractor-v2.js',
    } },
  { file: 'bookmarklets/12-extractor/url-diplicate-analyser.js', name: 'Duplicate links', tags: ['links'],
    about: 'Find links that appear more than once' },
  { file: 'bookmarklets/12-extractor/site.js', name: 'Search this site', tags: ['research'],
    about: 'Google search limited to this website' },
  { file: 'bookmarklets/12-extractor/analyse-website.js', name: 'Site technology', tags: ['research'],
    about: 'See what this website is built with' },
  { file: 'bookmarklets/07-archive/save-into-webarchive-bk.js', name: 'Archive page', tags: ['research'],
    about: 'Save a permanent copy in the Wayback Machine' },
  { file: 'bookmarklets/07-archive/search-inside-webarchive-bk.js', name: 'Old versions', tags: ['research'],
    about: 'See how this page looked in the past' },

  { file: 'bookmarklets/10-color-picker/color-grok-keep-open.js', name: 'Color picker', tags: ['images'],
    about: 'Copy any color on screen as HEX or RGB',
    also: {
      'Closes by itself': 'bookmarklets/10-color-picker/color-picker.js',
      'CoPiBoo original': 'bookmarklets/10-color-picker/color-picker-original.js',
    } },
  { file: 'bookmarklets/13-remove-media/toggle-on-off-save-original-state.js', name: 'Hide images', tags: ['images', 'reading'],
    about: 'Hide images and videos; click again to restore',
    also: { 'Remove for good': 'bookmarklets/13-remove-media/simple-remove-includes-background-images.js' } },
  { file: 'bookmarklets/13-remove-media/interactive-media-manager.js', name: 'Media manager', tags: ['images'],
    about: 'Count, remove or gray out images and videos' },
  { file: 'bookmarklets/12-extractor/t-l-charger-les-images-en-r-solution-maximale.js', name: 'WordPress images', tags: ['images', 'download'],
    about: 'Open the full-size images of a WordPress page' },
  { file: 'bookmarklets/14-misc/favicon-svg.js', name: 'Save site icon', tags: ['images', 'download'],
    about: 'Download this website\'s icon',
    also: { 'Version 2': 'bookmarklets/14-misc/favicon.js' } },

  { file: 'bookmarklets/09-privacy/clear-cache-bk.js', name: 'Clear site data', tags: ['privacy'],
    about: 'Erase what this site stored; it may log you out',
    also: { 'Keep cookies': 'bookmarklets/09-privacy/clear-cache-old.js' } },
  { file: 'bookmarklets/09-privacy/cookie-delete.js', name: 'Delete cookies', tags: ['privacy'],
    about: 'Delete this site\'s cookies; it may log you out' },

  { file: 'bookmarklets/15-mail-calendar/text-expander-mail.js', name: 'Type my email', tags: ['mail'],
    about: 'Fill in your email address. Bookmark: replace you@example.com with yours',
    also: { 'Short message': 'bookmarklets/15-mail-calendar/text-expander-mail-improved.js' } },
  { file: 'bookmarklets/15-mail-calendar/copy-email.js', name: 'Copy my email', tags: ['mail'],
    about: 'Copy your email address. Bookmark: replace you@example.com with yours' },
  { file: 'bookmarklets/12-extractor/new-email.js', name: 'New Gmail', tags: ['mail'],
    about: 'Write an email in a small window' },
  { file: 'bookmarklets/15-mail-calendar/calendar-popup.js', name: 'Calendar', tags: ['mail'],
    about: 'Google Calendar in a small window',
    also: { 'Full screen': 'bookmarklets/15-mail-calendar/calendar-fullscreen.js' } },
  { file: 'bookmarklets/14-misc/timer-seconds.js', name: 'Timer', tags: ['extra'],
    about: 'A simple countdown in seconds' },

  { file: 'downloaders/youtube.js', name: 'YouTube', tags: ['download'], about: 'Download this YouTube video' },
  { file: 'downloaders/instagram.js', name: 'Instagram', tags: ['download'], about: 'Download this post, reel or story' },
  { file: 'downloaders/facebook.js', name: 'Facebook', tags: ['download'], about: 'Download this Facebook video' },
  { file: 'downloaders/tiktok.js', name: 'TikTok', tags: ['download'], about: 'Download this TikTok' },
  { file: 'downloaders/x-twitter.js', name: 'X / Twitter', tags: ['download'], about: 'Download the video in this post' },
  { file: 'downloaders/reddit.js', name: 'Reddit', tags: ['download'], about: 'Download the video in this post' },
  { file: 'downloaders/pinterest.js', name: 'Pinterest', tags: ['download'], about: 'Download this pin' },
  { file: 'downloaders/linkedin.js', name: 'LinkedIn', tags: ['download'], about: 'Download the video in this post' },
  { file: 'downloaders/vimeo.js', name: 'Vimeo', tags: ['download'], about: 'Download this Vimeo video' },
  { file: 'downloaders/soundcloud.js', name: 'SoundCloud', tags: ['download'], about: 'Download this track' },
  { file: 'downloaders/twitch.js', name: 'Twitch', tags: ['download'], about: 'Download this clip or video' },
  { file: 'downloaders/snapchat.js', name: 'Snapchat', tags: ['download'], about: 'Download this Spotlight or story' },
];
if (typeof module !== 'undefined') module.exports = TOOLS;
