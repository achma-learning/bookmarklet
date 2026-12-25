/*
 * This list IS the website. To update it, edit this file and push to main.
 *
 *   Add a tool      copy a line, then change file, name and about
 *   Remove a tool   delete its line (the .js file stays in the repo)
 *   Show it first   move its line up into "Everyday"
 *
 * The page loads each bookmarklet straight from `file`, so code changes need
 * no edit here. Check your work with: node .scripts/check-bookmarklets.js
 */
const TOOLS = {
  /* Always visible. Keep this group short. */
  'Everyday': [
    { file: 'bookmarklets/02-force-copy/force-copy.js', name: 'Force copy', about: 'Select, copy and right-click on pages that block it' },
    { file: 'bookmarklets/03-translate/translate-page-to-un-launage-bk.js', name: 'Translate', about: 'Open this page in another language' },
    { file: 'downloaders/universal.js', name: 'Download video', about: 'Pick a download service for the video on this page' },
    { file: 'bookmarklets/08-ocr/local-ocr-bk.js', name: 'Image to text', about: 'Read the text inside an image, on your own computer' },
    { file: 'bookmarklets/11-dark-mode/dark-mode-5.js', name: 'Dark mode', about: 'Turn any page black; click again to undo' },
    { file: 'bookmarklets/04-qr-code/qr-code-interactive-bk.js', name: 'QR code', about: 'Send this page to your phone' },
  ],

  /* Shown by "Show all" and by search. */
  'More tools': [
    { file: 'bookmarklets/11-dark-mode/reader-mode-1.js', name: 'Reader mode', about: 'Only the article, on a calm background' },
    { file: 'bookmarklets/05-edit-page/edit-page-bk.js', name: 'Edit page', about: 'Type anywhere on the page' },
    { file: 'bookmarklets/05-edit-page/export-full-clone.js', name: 'Edit and export', about: 'Edit the page, then save it as an HTML file' },
    { file: 'bookmarklets/14-misc/full-page-screenshot.js', name: 'Print or PDF', about: 'Save the page as a PDF' },
    { file: 'bookmarklets/12-extractor/list-all.js', name: 'Get links', about: 'List, filter and copy every link on the page' },
    { file: 'bookmarklets/12-extractor/site.js', name: 'Search this site', about: 'Google search limited to this website' },
    { file: 'bookmarklets/12-extractor/analyse-website.js', name: 'Site technology', about: 'See what this website is built with' },
    { file: 'bookmarklets/07-archive/save-into-webarchive-bk.js', name: 'Archive page', about: 'Save a permanent copy in the Wayback Machine' },
    { file: 'bookmarklets/07-archive/search-inside-webarchive-bk.js', name: 'Old versions', about: 'See how this page looked in the past' },
    { file: 'bookmarklets/10-color-picker/color-grok-keep-open.js', name: 'Color picker', about: 'Copy any color on screen as HEX or RGB' },
    { file: 'bookmarklets/13-remove-media/toggle-on-off-save-original-state.js', name: 'Hide images', about: 'Hide images and videos; click again to restore' },
    { file: 'bookmarklets/14-misc/advertisement-remover.js', name: 'Remove ads', about: 'Delete common ad blocks from the page' },
    { file: 'bookmarklets/13-remove-media/restore-rightclick.js', name: 'Right-click', about: 'Bring back the right-click menu' },
    { file: 'bookmarklets/14-misc/favicon-svg.js', name: 'Save site icon', about: 'Download this website\'s icon' },
    { file: 'bookmarklets/09-privacy/clear-cache-bk.js', name: 'Clear site data', about: 'Erase what this site stored; it may log you out' },
    { file: 'bookmarklets/14-misc/timer-seconds.js', name: 'Timer', about: 'A simple countdown in seconds' },
    { file: 'bookmarklets/12-extractor/new-email.js', name: 'New Gmail', about: 'Write an email in a small window' },
    { file: 'bookmarklets/15-mail-calendar/calendar-popup.js', name: 'Calendar', about: 'Google Calendar in a small window' },
  ],

  'Download from one site': [
    { file: 'downloaders/youtube.js', name: 'YouTube' },
    { file: 'downloaders/instagram.js', name: 'Instagram' },
    { file: 'downloaders/facebook.js', name: 'Facebook' },
    { file: 'downloaders/tiktok.js', name: 'TikTok' },
    { file: 'downloaders/x-twitter.js', name: 'X' },
    { file: 'downloaders/reddit.js', name: 'Reddit' },
    { file: 'downloaders/pinterest.js', name: 'Pinterest' },
    { file: 'downloaders/linkedin.js', name: 'LinkedIn' },
    { file: 'downloaders/vimeo.js', name: 'Vimeo' },
    { file: 'downloaders/soundcloud.js', name: 'SoundCloud' },
    { file: 'downloaders/twitch.js', name: 'Twitch' },
    { file: 'downloaders/snapchat.js', name: 'Snapchat' },
  ],
};
if (typeof module !== 'undefined') module.exports = TOOLS;
