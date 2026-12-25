#!/usr/bin/env node
/**
 * Builds bookmarklet-aio.user.js: every tool in data/tools.js as one userscript.
 *
 *   node .scripts/build-userscript.js
 *
 * The version changes only when the content does, so userscript managers offer
 * an update exactly when there is one.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'bookmarklet-aio.user.js');
const MAIL = 'you@example.com';
const SITE = 'https://achma-learning.github.io/bookmarklet/';

/* Percent-decode the way browsers do: byte by byte, then as UTF-8. */
function decode(payload) {
  const bytes = Buffer.from(payload.trim().slice('javascript:'.length), 'utf8');
  const out = [];
  for (let i = 0; i < bytes.length; i++) {
    const hex = bytes[i] === 0x25 ? bytes.toString('latin1', i + 1, i + 3) : '';
    if (/^[0-9a-f]{2}$/i.test(hex)) { out.push(parseInt(hex, 16)); i += 2; } else out.push(bytes[i]);
  }
  return Buffer.from(out).toString('utf8');
}

function render(version) {
  const tools = require('../data/tools.js').flatMap(t => [
    { ...t },
    ...Object.entries(t.also || {}).map(([label, file]) => ({ file, name: `${t.name}: ${label}`, about: t.about, tags: t.tags })),
  ]);
  const entries = tools.map(t => {
    const about = t.about.replace(/ Bookmark: .*$/, '');
    /* `with (page)` gives the code the same globals it has as a bookmarklet. */
    let code = decode(fs.readFileSync(path.join(ROOT, t.file), 'utf8'));
    if (code.includes(MAIL)) code = `const __mail = myEmail(); if (!__mail) return;\n${code.replace(new RegExp(`(["'])${MAIL}\\1`, 'g'), '__mail')}`;
    return `  // ${t.file}\n  { name: ${JSON.stringify(t.name)}, about: ${JSON.stringify(about)}, tags: ${JSON.stringify(t.tags.join(' '))}, run() { with (page) {\n${code}\n  } } },`;
  });
  return fs.readFileSync(path.join(__dirname, 'userscript-template.js'), 'utf8')
    .replace('__VERSION__', () => version)
    .replaceAll('__SITE__', () => SITE)
    .replace('  /*__TOOLS__*/', () => entries.join('\n'));
}

const versionOf = text => (text.match(/^\/\/ @version\s+(\S+)/m) || [])[1];
/* True when the committed userscript matches data/tools.js and the payloads. */
function isCurrent() {
  if (!fs.existsSync(OUT)) return false;
  const now = fs.readFileSync(OUT, 'utf8');
  return now === render(versionOf(now));
}
module.exports = { isCurrent };

if (require.main === module) {
  if (isCurrent()) { console.log('bookmarklet-aio.user.js is already up to date'); process.exit(0); }
  const d = new Date();
  const version = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours() * 100 + d.getUTCMinutes()].join('.');
  const text = render(version);
  fs.writeFileSync(OUT, text);
  console.log(`wrote bookmarklet-aio.user.js ${version} (${Math.round(text.length / 1024)} KB)`);
}
