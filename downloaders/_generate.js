#!/usr/bin/env node
/**
 * Generator for per-site download bookmarklets.
 *
 * One declarative config per supported site → one self-contained `.js` file
 * containing a drag-and-drop-ready `javascript:` payload.
 *
 *   Usage:  node _generate.js
 *
 * Each output is single-line, shadow-DOM isolated, keyboard-driven, and
 * strips known tracking parameters before opening the chosen downloader.
 */
'use strict';

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// Service tuple shape:  [name, tag, url, idType|null]
//   tag       : say whether the site opens with the link filled in
//   url       : may contain {URL} (full link, encoded) and/or {ID} (extracted)
//   idType    : key into ID_RX in the runtime template
// ---------------------------------------------------------------------------

// Checked 2026-12-25. Cobalt's supported sites: https://api.cobalt.tools/ (no YouTube there since 2025).
const SITES = {
  youtube: {
    label: 'YouTube',
    hosts: ['youtube.com', 'youtu.be', 'm.youtube.com', 'music.youtube.com'],
    strip: ['si', 'feature', 'pp', 't', 'ab_channel', 'utm_source',
            'utm_medium', 'utm_campaign', 'utm_content'],
    id_extractor: 'ytId',
    services: [
      ['9xBuddy', 'link filled in',
        'https://9xbuddy.com/process?url={URL}', null],
      ['downr', 'paste the link, already copied',
        'https://downr.org/', null],
      ['SaveFrom', 'not in the US • link filled in',
        'https://en.savefrom.net/?url={URL}', null],
    ],
  },

  instagram: {
    label: 'Instagram',
    hosts: ['instagram.com', 'www.instagram.com'],
    strip: ['igshid', 'igsh', 'utm_source', 'utm_medium', 'hl'],
    id_extractor: 'igId',
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['FastDL', 'link filled in',
        'https://fastdl.app/?url={URL}', null],
      ['SaveClip', 'paste the link, already copied',
        'https://saveclip.app/en', null],
      ['Publer', 'paste the link, already copied',
        'https://publer.com/tools/instagram-video-downloader?url={URL}', null],
      ['Toolzu', 'paste the link, already copied',
        'https://toolzu.com/downloader/instagram/', null],
    ],
  },

  facebook: {
    label: 'Facebook',
    hosts: ['facebook.com', 'www.facebook.com', 'm.facebook.com',
            'web.facebook.com', 'fb.watch', 'business.facebook.com'],
    strip: ['fbclid', 'mibextid', '_rdr', 'ref', 'comment_id',
            'utm_source', 'utm_medium', 'utm_campaign'],
    rewrite: { 'm.facebook.com': 'www.facebook.com',
               'web.facebook.com': 'www.facebook.com' },
    id_extractor: 'fbId',
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['FDown', 'paste the link, already copied',
        'https://fdown.net/', null],
      ['SnapSave', 'paste the link, already copied',
        'https://snapsave.app/', null],
      ['GetfVid', 'paste the link, already copied',
        'https://getfvid.com/', null],
      ['Publer', 'paste the link, already copied',
        'https://publer.com/tools/facebook-video-downloader?url={URL}', null],
    ],
  },

  'x-twitter': {
    label: 'X / Twitter',
    hosts: ['x.com', 'twitter.com', 'mobile.twitter.com', 'mobile.x.com'],
    strip: ['s', 't', 'ref_src', 'ref_url', 'cxt', 'twclid',
            'utm_source', 'utm_medium'],
    rewrite: { 'twitter.com': 'x.com', 'mobile.twitter.com': 'x.com',
               'mobile.x.com': 'x.com' },
    id_extractor: 'xId',
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['Publer', 'link filled in',
        'https://publer.com/tools/twitter-video-downloader?url={URL}', null],
      ['Twitsave', 'link filled in',
        'https://twitsave.com/info?url={URL}', null],
      ['ssstwitter', 'paste the link, already copied',
        'https://ssstwitter.com/', null],
      ['SnapTwitter', 'paste the link, already copied',
        'https://snaptwitter.com/', null],
    ],
  },

  tiktok: {
    label: 'TikTok',
    hosts: ['tiktok.com', 'www.tiktok.com', 'vm.tiktok.com',
            'vt.tiktok.com', 'm.tiktok.com'],
    strip: ['is_from_webapp', 'sender_device', '_r', '_t',
            'checksum', 'share_app_id', 'share_link_id',
            'social_share_type', 'utm_source', 'utm_medium'],
    id_extractor: 'ttId',
    services: [
      ['Cobalt', 'no watermark • link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['SSSTik', 'no watermark • paste the link, already copied',
        'https://ssstik.io/', null],
      ['SnapTik', 'no watermark • paste the link, already copied',
        'https://snaptik.app/', null],
      ['MusicalDown', 'paste the link, already copied',
        'https://musicaldown.com/en', null],
    ],
  },

  reddit: {
    label: 'Reddit',
    hosts: ['reddit.com', 'www.reddit.com', 'old.reddit.com',
            'new.reddit.com', 'i.redd.it', 'v.redd.it'],
    strip: ['share_id', 'utm_source', 'utm_medium', 'utm_name',
            'context', 'ref', 'ref_source', 'rdt'],
    rewrite: { 'old.reddit.com': 'www.reddit.com',
               'new.reddit.com': 'www.reddit.com' },
    id_extractor: 'rdId',
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['RedditSave', 'link filled in',
        'https://redditsave.com/info?url={URL}', null],
      ['Viddit', 'link filled in',
        'https://viddit.red/?url={URL}', null],
      ['SaveMP4', 'paste the link, already copied',
        'https://savemp4.red/', null],
    ],
  },

  pinterest: {
    label: 'Pinterest',
    hosts: ['pinterest.com', 'www.pinterest.com', 'pin.it',
            'pinterest.fr', 'pinterest.co.uk', 'pinterest.de'],
    strip: ['epik', 'utm_source', 'utm_medium', 'utm_campaign',
            'rs', 'amp_client_id'],
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['ExpertsPHP', 'paste the link, already copied',
        'https://www.expertsphp.com/pinterest-video-downloader.html', null],
      ['SavePin', 'paste the link, already copied',
        'https://www.savepin.app/', null],
    ],
  },

  linkedin: {
    label: 'LinkedIn',
    hosts: ['linkedin.com', 'www.linkedin.com'],
    strip: ['utm_source', 'utm_medium', 'utm_campaign',
            'trk', 'trackingId', 'lipi'],
    services: [
      ['Publer', 'link filled in',
        'https://publer.com/tools/linkedin-video-downloader?url={URL}', null],
      ['ExpertsTool', 'paste the link, already copied',
        'https://expertstool.com/linkedin-video-downloader/', null],
    ],
  },

  vimeo: {
    label: 'Vimeo',
    hosts: ['vimeo.com', 'player.vimeo.com'],
    strip: ['utm_source', 'utm_medium', 'utm_campaign', 'share', 'h'],
    id_extractor: 'vmId',
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['9xBuddy', 'link filled in',
        'https://9xbuddy.com/process?url={URL}', null],
      ['SaveVideo', 'paste the link, already copied',
        'https://www.savevideo.me/', null],
    ],
  },

  soundcloud: {
    label: 'SoundCloud',
    hosts: ['soundcloud.com', 'on.soundcloud.com', 'm.soundcloud.com'],
    strip: ['si', 'utm_source', 'utm_medium', 'utm_campaign', 'in'],
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['KlickAud', 'paste the link, already copied',
        'https://www.klickaud.org/', null],
    ],
  },

  twitch: {
    label: 'Twitch',
    hosts: ['twitch.tv', 'www.twitch.tv', 'clips.twitch.tv', 'm.twitch.tv'],
    strip: ['t', 'tt_content', 'tt_medium', 'filter',
            'utm_source', 'utm_medium'],
    services: [
      ['Cobalt', 'clips only • link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['Untwitch', 'link filled in',
        'https://untwitch.com/?url={URL}', null],
      ['9xBuddy', 'link filled in',
        'https://9xbuddy.com/process?url={URL}', null],
    ],
  },

  snapchat: {
    label: 'Snapchat',
    hosts: ['snapchat.com', 'www.snapchat.com', 'story.snapchat.com',
            't.snapchat.com'],
    strip: ['share_id', 'sid', 'lng', 'utm_source'],
    services: [
      ['Cobalt', 'link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['ExpertsTool', 'paste the link, already copied',
        'https://expertstool.com/snapchat-video-downloader/', null],
    ],
  },

  universal: {
    label: 'Universal (any site)',
    hosts: [],
    strip: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term',
            'utm_content', 'fbclid', 'gclid', 'yclid', 'mc_cid',
            'mc_eid', '_ga', 'igshid', 'si', 'share_id'],
    services: [
      ['Cobalt', '20 sites, not YouTube • link filled in',
        'https://cobalt.tools/?u={URL}', null],
      ['9xBuddy', 'YouTube and more • link filled in',
        'https://9xbuddy.com/process?url={URL}', null],
      ['downr', 'YouTube and more • paste the link, already copied',
        'https://downr.org/', null],
      ['SaveFrom', 'not in the US • link filled in',
        'https://en.savefrom.net/?url={URL}', null],
    ],
  },
};

// ---------------------------------------------------------------------------
// Runtime template — emitted as a single line `javascript:` payload.
// `__CFG__` placeholder is replaced with a JSON literal for each site.
// ---------------------------------------------------------------------------

const JS_TEMPLATE =
`javascript:(()=>{'use strict';let tt;try{tt=trustedTypes.createPolicy('bk',{createHTML:s=>s})}catch(e){}` +
`const H=s=>tt?tt.createHTML(s):s;const CFG=__CFG__;const KEY='bk-dl:last:'+CFG.id;` +
`const ID_RX={ytId:/(?:v=|youtu\\.be\\/|\\/shorts\\/|\\/embed\\/|\\/v\\/)([\\w-]{11})/,` +
`igId:/\\/(?:p|reel|reels|tv)\\/([\\w-]+)/,` +
`fbId:/(?:\\/videos\\/|\\/watch\\/?\\?v=|\\/reel\\/|fb\\.watch\\/)([\\w-]+)/,` +
`xId:/\\/status(?:es)?\\/(\\d+)/,` +
`ttId:/\\/video\\/(\\d+)|vm\\.tiktok\\.com\\/(\\w+)|vt\\.tiktok\\.com\\/(\\w+)/,` +
`rdId:/\\/comments\\/(\\w+)/,` +
`vmId:/vimeo\\.com\\/(\\d+)/};` +
`function extractId(u,t){const m=u.match(ID_RX[t]||/$^/);return m?(m[1]||m[2]||m[3]||''):''}` +
`function clean(u){try{const x=new URL(u);if(CFG.rewrite&&CFG.rewrite[x.hostname])x.hostname=CFG.rewrite[x.hostname];` +
`(CFG.strip||[]).forEach(p=>x.searchParams.delete(p));` +
`[...x.searchParams.keys()].filter(k=>/^utm_/i.test(k)).forEach(k=>x.searchParams.delete(k));` +
`return x.toString()}catch(e){return u}}` +
`function looksValid(u){try{const h=new URL(u).hostname.replace(/^www\\./,'');if(!CFG.hosts||!CFG.hosts.length)return true;` +
`return CFG.hosts.some(d=>h===d||h.endsWith('.'+d))}catch(e){return false}}` +
`const raw=location.href;const url=clean(raw);` +
`if(!looksValid(raw)){if(!confirm(CFG.label+' downloader\\n\\nThis page does not look like '+CFG.label+'.\\nProceed anyway?'))return}` +
`navigator.clipboard.writeText(url).catch(()=>{});` +
`const last=(()=>{try{return localStorage.getItem(KEY)||''}catch(e){return ''}})();` +
`const host_el=document.createElement('div');host_el.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483647;';` +
`const sh=host_el.attachShadow({mode:'closed'});` +
'sh.innerHTML=H(`<style>:host{all:initial}*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
'.bg{position:fixed;inset:0;background:rgba(8,8,16,.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;animation:f .18s ease-out}' +
'@keyframes f{from{opacity:0}to{opacity:1}}' +
'.box{background:#13131a;color:#f0f0f5;border:1px solid #2c2c3a;border-radius:14px;padding:18px 20px 16px;width:min(94vw,460px);max-height:90vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.6)}' +
'.h{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:8px}' +
'h2{font:700 17px/1.2 system-ui;margin:0;color:#fff}' +
'.x{background:none;border:0;color:#888;font-size:22px;cursor:pointer;line-height:1;padding:0 4px}.x:hover{color:#fff}' +
'.u{font:11px/1.4 ui-monospace,Menlo,monospace;color:#7ad;background:#0c0c14;border:1px solid #1f1f2a;border-radius:6px;padding:6px 8px;word-break:break-all;margin-bottom:10px;max-height:60px;overflow:auto}' +
'.row{display:flex;gap:8px;margin-bottom:12px}' +
'.row button{flex:1;background:#1f2230;color:#cfd;border:1px solid #2c3142;border-radius:7px;padding:7px 10px;font:600 12px system-ui;cursor:pointer}' +
'.row button:hover{background:#262a3a;border-color:#3a4360}' +
'.list{display:grid;gap:6px}' +
'.s{display:flex;align-items:center;gap:10px;background:#1a1a24;border:1px solid #262635;border-radius:9px;padding:10px 12px;cursor:pointer;text-align:left;color:#eaeaf2;transition:transform .06s,border-color .12s,background .12s;width:100%;font:inherit}' +
'.s:hover,.s:focus{outline:none;background:#22243a;border-color:#4a4dff}.s:active{transform:scale(.985)}' +
'.s.last{border-color:#5b5cf0;box-shadow:0 0 0 1px rgba(91,92,240,.35) inset}' +
'.k{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;background:#2c2c3a;color:#8a8aa0;border-radius:5px;font:600 11px ui-monospace,monospace}' +
'.n{font:700 14px system-ui;color:#fff}' +
'.t{font:400 12px system-ui;color:#9a9ab0;margin-top:1px}' +
'.c{display:flex;flex-direction:column;flex:1;min-width:0}' +
'.f{font:500 11px system-ui;color:#666;margin-top:10px;text-align:center}</style>' +
'<div class="bg" part="bg"><div class="box" role="dialog" aria-label="Downloader">' +
'<div class="h"><h2>${CFG.label} downloader</h2><button class="x" aria-label="Close">×</button></div>' +
'<div class="u" id="u">${url.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</div>' +
'<div class="row"><button id="copy">Copy URL</button><button id="raw">Open raw</button><button id="dlp" title="Copies a command for yt-dlp, a free program that downloads from most sites">yt-dlp command</button></div>' +
'<div class="list"></div>' +
'<div class="f">Press 1-9 to pick · Esc to close · Enter on focus</div>' +
'</div></div>`);' +
`const list=sh.querySelector('.list');` +
`CFG.services.forEach((s,i)=>{const b=document.createElement('button');b.className='s'+(s.name===last?' last':'');b.dataset.idx=i;` +
"b.innerHTML=H(`<span class=\"k\">${i+1}</span><span class=\"c\"><span class=\"n\">${s.name}</span><span class=\"t\">${s.tag}</span></span>`);" +
`list.appendChild(b)});` +
`const close=()=>{document.removeEventListener('keydown',onKey,true);host_el.remove()};` +
`const open=(i)=>{const s=CFG.services[i];if(!s)return;let target=s.url;` +
`if(target.includes('{ID}')){const id=extractId(url,s.idType||CFG.id_extractor);` +
`if(!id){alert('Could not extract '+CFG.label+' ID from URL.');return}` +
`target=target.replace('{ID}',encodeURIComponent(id))}` +
`target=target.replace('{URL}',encodeURIComponent(url));` +
`try{localStorage.setItem(KEY,s.name)}catch(e){}` +
`window.open(target,'_blank','noopener,noreferrer');close()};` +
`sh.querySelector('.x').onclick=close;` +
`sh.querySelector('.bg').addEventListener('click',e=>{if(e.target.classList.contains('bg'))close()});` +
`const copy=(sel,text)=>{sh.querySelector(sel).onclick=()=>{navigator.clipboard.writeText(text).then(()=>{const b=sh.querySelector(sel);const t=b.textContent;b.textContent='Copied ✓';setTimeout(()=>b.textContent=t,1200)})}};copy('#copy',url);` +
/* Quotes, $, backticks and ! are encoded so a strange URL cannot run anything in the terminal. */
`copy('#dlp','yt-dlp "'+url.replace(/["$\\x60\\\\!]/g,c=>'%'+c.charCodeAt(0).toString(16))+'"');` +
`sh.querySelector('#raw').onclick=()=>{window.open(url,'_blank','noopener,noreferrer');close()};` +
`list.querySelectorAll('.s').forEach(b=>{b.onclick=()=>open(+b.dataset.idx)});` +
`function onKey(e){if(e.key==='Escape'){e.preventDefault();close()}` +
`else if(/^[1-9]$/.test(e.key)){const i=+e.key-1;if(i<CFG.services.length){e.preventDefault();open(i)}}}` +
`document.addEventListener('keydown',onKey,true);` +
`document.body.appendChild(host_el);` +
`const first=sh.querySelector('.s.last')||sh.querySelector('.s');if(first)first.focus()})();`;

// ---------------------------------------------------------------------------

function buildCfg(id, site) {
  const services = site.services.map(([name, tag, url, idType]) => {
    const s = { name, tag, url };
    if (idType) s.idType = idType;
    return s;
  });
  const cfg = {
    id,
    label: site.label,
    hosts: site.hosts,
    strip: site.strip || [],
    id_extractor: site.id_extractor || null,
    services,
  };
  if (site.rewrite) cfg.rewrite = site.rewrite;
  return cfg;
}

const OUT = __dirname;
let total = 0;
for (const [id, site] of Object.entries(SITES)) {
  const cfg = buildCfg(id, site);
  const cfgJson = JSON.stringify(cfg);
  const payload = JS_TEMPLATE.replace('__CFG__', cfgJson).replace(/\n/g, '');
  const file = path.join(OUT, `${id}.js`);
  fs.writeFileSync(file, payload + '\n', 'utf8');
  console.log(`  wrote ${file} (${payload.length} chars)`);
  total++;
}
console.log(`\n${total} bookmarklet(s) generated.`);
