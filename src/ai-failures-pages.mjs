// Builds /ai-failures.html (AI Mistakes, Breaches, Lab Blind Spots & System Breaks Atlas)
// AND individual SEO/AEO/GEO shareable pages at /ai-failures/<id>.html
import { mkdirSync, writeFileSync } from "node:fs";
import { AI_FAILURES_DATA, AI_FAILURE_TABS, AI_FAILURE_VENDORS } from "./ai-failures-data.mjs";

const SITE_URL = "https://cipherati.com/";
const CSP_META = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: https://*.google-analytics.com https://*.googletagmanager.com; connect-src 'self' https://docs.google.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; object-src 'none'; base-uri 'self'; form-action 'self' https://docs.google.com; upgrade-insecure-requests;";

function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function gaConsentSnippet() {
  return `<div id="gaBar" role="dialog" aria-label="Analytics choice" hidden style="position:fixed;left:10px;right:10px;bottom:10px;z-index:90;background:#0f172a;color:#fff;border-radius:14px;padding:12px 14px;display:none;gap:10px;align-items:center;flex-wrap:wrap;font-size:13.5px;line-height:1.4;box-shadow:0 6px 24px rgba(0,0,0,.3)">
  <span style="flex:1 1 220px">Help us count visitors? Anonymous page views only. No personal details.</span>
  <button id="gaYes" type="button" style="background:#10b981;color:#fff;border:0;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer">Yes</button>
  <button id="gaNo" type="button" style="background:transparent;color:#fff;border:1px solid #64748b;border-radius:10px;padding:9px 16px;cursor:pointer">No thanks</button>
</div>
<script>
(function(){
  var K="cipherati-ga-consent",bar=document.getElementById("gaBar"),v=null;
  try{v=localStorage.getItem(K);}catch(e){}
  function load(){
    if(window.__gaLoaded)return;window.__gaLoaded=1;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments);};
    gtag("js",new Date());
    gtag("config","G-6YXH14ZGPR",{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-6YXH14ZGPR";document.head.appendChild(s);
  }
  window.cTrack=function(ev,params){if(typeof window.gtag==="function"){try{window.gtag("event",ev,params||{});}catch(e){}}};
  function set(x){try{localStorage.setItem(K,x);}catch(e){} if(bar)bar.style.display="none";if(x==="yes")load();}
  if(v==="yes"){load();}
  else if(v!=="no"&&bar){bar.hidden=false;bar.style.display="flex";}
  var y=document.getElementById("gaYes"),n=document.getElementById("gaNo");
  if(y)y.addEventListener("click",function(){set("yes");});
  if(n)n.addEventListener("click",function(){set("no");});
})();
</script>`;
}

const SHARED_CSS = `
  :root {
    --bg: #f8fafc; --surface: #ffffff; --surface-2: #f1f5f9;
    --line: #e2e8f0; --line-strong: #cbd5e1;
    --text: #0f172a; --text-2: #334155; --muted: #64748b;
    --accent: #2563eb; --accent-soft: #eff6ff; --accent-border: #bfdbfe;
    --red: #b91c1c; --red-soft: #fef2f2; --red-border: #fecaca;
    --amber: #b45309; --amber-soft: #fffbeb; --amber-border: #fde68a;
    --green: #047857; --green-soft: #ecfdf5; --green-border: #a7f3d0;
    --shadow: 0 1px 3px rgba(15,23,42,.05);
  }
  html[data-theme="dark"] {
    --bg: #090d16; --surface: #111827; --surface-2: #1e293b;
    --line: #1e293b; --line-strong: #334155;
    --text: #f8fafc; --text-2: #cbd5e1; --muted: #94a3b8;
    --accent: #60a5fa; --accent-soft: rgba(59,130,246,.14); --accent-border: rgba(59,130,246,.35);
    --red: #fca5a5; --red-soft: rgba(239,68,68,.13); --red-border: rgba(239,68,68,.35);
    --amber: #fcd34d; --amber-soft: rgba(245,158,11,.13); --amber-border: rgba(245,158,11,.35);
    --green: #6ee7b7; --green-soft: rgba(16,185,129,.13); --green-border: rgba(16,185,129,.35);
    --shadow: 0 1px 3px rgba(0,0,0,.35);
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--text); line-height: 1.55; -webkit-font-smoothing: antialiased; }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  header { position: sticky; top: 0; z-index: 30; background: var(--surface); border-bottom: 1px solid var(--line); }
  .hdr { max-width: 1180px; margin: 0 auto; padding: 11px 18px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .brand { display: flex; align-items: center; gap: 9px; font-weight: 900; font-size: 16.5px; color: var(--text); text-decoration: none !important; white-space: nowrap; }
  .brand:hover { text-decoration: none !important; }
  .menu-btn { width: 34px; height: 34px; border-radius: 9px; border: 1px solid var(--line); background: var(--surface-2); color: var(--text); font-size: 17px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .drawer-bg { position: fixed; inset: 0; z-index: 80; background: rgba(15,23,42,.45); display: none; }
  .drawer-bg.open { display: block; }
  .drawer { position: fixed; top: 0; left: 0; bottom: 0; z-index: 81; width: 270px; max-width: 82vw; background: var(--surface); border-right: 1px solid var(--line); padding: 18px 14px; display: flex; flex-direction: column; gap: 6px; transform: translateX(-100%); transition: transform .2s ease; }
  .drawer.open { transform: translateX(0); }
  .drawer-grp { font-size: 10.5px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: var(--muted); padding: 11px 10px 3px; margin-top: 4px; border-top: 1px solid var(--line); }
  .drawer a { display: flex; flex-direction: column; padding: 8px 10px; border-radius: 10px; color: var(--text); font-weight: 700; font-size: 13.5px; text-decoration: none; line-height: 1.25; }
  .drawer a small { font-weight: 500; font-size: 11.5px; color: var(--muted); margin-top: 2px; }
  .drawer a:hover { background: var(--surface-2); text-decoration: none; }
  .drawer-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; padding: 0 4px; }
  .mark { width: 29px; height: 29px; border-radius: 8px; background: #2563eb; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 15px; }
  .nav { display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; }
  .pill { border: 1px solid var(--line); background: var(--surface-2); color: var(--text); border-radius: 999px; padding: 6px 12px; font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; text-decoration: none; }
  .pill:hover { border-color: var(--line-strong); text-decoration: none; }
  @media (max-width: 680px) { .nav a.hide-m { display: none; } .hdr { padding: 10px 14px; } }
  main { max-width: 1180px; margin: 0 auto; padding: 24px 18px 64px; }
  .crumbs { font-size: 12.5px; color: var(--muted); display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
  .crumbs a { color: var(--muted); font-weight: 600; }
  .hero { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
  .kicker { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--red); background: var(--red-soft); border: 1px solid var(--red-border); padding: 4px 10px; border-radius: 999px; margin-bottom: 10px; }
  h1 { margin: 0; font-size: clamp(25px, 3.6vw, 38px); font-weight: 900; letter-spacing: -.03em; line-height: 1.12; }
  .lead { margin: 8px 0 0; font-size: 15.5px; color: var(--text-2); max-width: 720px; }
  .stats { display: flex; gap: 9px; flex-wrap: wrap; }
  .stat { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 9px 14px; min-width: 96px; box-shadow: var(--shadow); }
  .stat strong { display: block; font-size: 20px; font-weight: 900; line-height: 1.1; }
  .stat span { font-size: 11.5px; color: var(--muted); font-weight: 600; }
  .sync-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; padding: 10px 14px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; font-size: 12.5px; color: var(--text-2); }
  .sync-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; margin-right: 6px; }
  .controls { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 15px; margin-bottom: 20px; box-shadow: var(--shadow); }
  .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
  .tab { border: 1px solid var(--line); background: var(--surface-2); color: var(--text-2); border-radius: 10px; padding: 9px 13px; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
  .tab.active { background: var(--text); color: var(--surface); border-color: var(--text); }
  .tab .cnt { font-size: 11px; font-weight: 800; padding: 1px 6px; border-radius: 999px; background: rgba(148,163,184,.25); }
  .row2 { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
  .search { flex: 1 1 240px; padding: 9px 13px; border-radius: 10px; border: 1px solid var(--line-strong); background: var(--bg); color: var(--text); font-size: 14px; font-family: inherit; }
  .view-seg { display: inline-flex; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
  .view-seg button { border: 0; background: var(--surface-2); color: var(--text-2); padding: 8px 12px; font-size: 12.5px; font-weight: 700; cursor: pointer; }
  .view-seg button.active { background: var(--accent); color: #fff; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  .chip { border: 1px solid var(--line); background: transparent; color: var(--text-2); border-radius: 999px; padding: 5px 11px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .chip.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-border); }
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  @media (max-width: 980px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 660px) { .grid { grid-template-columns: 1fr; } }
  .timeline { display: flex; flex-direction: column; gap: 14px; border-left: 3px solid var(--line-strong); padding-left: 18px; margin-left: 8px; }
  .tl-year { font-size: 18px; font-weight: 900; color: var(--accent); margin: 12px 0 4px; }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 17px; display: flex; flex-direction: column; justify-content: space-between; gap: 11px; box-shadow: var(--shadow); }
  .card:hover { border-color: var(--line-strong); }
  .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .bl { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
  .badge { font-size: 10.5px; font-weight: 800; padding: 2.5px 7px; border-radius: 6px; text-transform: uppercase; letter-spacing: .04em; }
  .b-crit { background: var(--red-soft); color: var(--red); border: 1px solid var(--red-border); }
  .b-high { background: var(--amber-soft); color: var(--amber); border: 1px solid var(--amber-border); }
  .b-info { background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-border); }
  .b-vendor { background: var(--surface-2); color: var(--text-2); border: 1px solid var(--line); }
  .b-live { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
  .dt { font-size: 11.5px; color: var(--muted); font-weight: 700; white-space: nowrap; }
  .card h3 { margin: 0; font-size: 16.5px; font-weight: 800; letter-spacing: -.018em; line-height: 1.28; }
  .card h3 a { color: var(--text); }
  .blk { font-size: 13.5px; color: var(--text-2); line-height: 1.48; }
  .blk strong { display: block; font-size: 10.5px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); margin-bottom: 2px; }
  .fix { background: var(--green-soft); border: 1px solid var(--green-border); border-radius: 10px; padding: 9px 11px; font-size: 12.5px; color: var(--text); }
  .fix strong { color: var(--green); }
  .foot { border-top: 1px solid var(--line); padding-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: 12px; }
  .src { color: var(--muted); font-weight: 600; }
  .acts { display: flex; gap: 10px; align-items: center; }
  .wa-btn { border: 1px solid var(--line); background: var(--surface-2); color: var(--text); border-radius: 7px; padding: 4px 8px; font-size: 11.5px; font-weight: 700; cursor: pointer; }
  .faq { margin-top: 34px; background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 20px; }
  .faq h2 { margin: 0 0 12px; font-size: 20px; letter-spacing: -.02em; }
  .faq details { border-top: 1px solid var(--line); padding: 11px 0; }
  .faq details:first-of-type { border-top: 0; }
  .faq summary { font-weight: 700; font-size: 14.5px; cursor: pointer; }
  .faq p { margin: 7px 0 0; font-size: 14px; color: var(--text-2); }
  .empty { grid-column: 1 / -1; background: var(--surface); border: 1px dashed var(--line-strong); border-radius: 14px; padding: 34px 18px; text-align: center; color: var(--muted); }
  footer { margin-top: 36px; padding-top: 18px; border-top: 1px solid var(--line); font-size: 13px; color: var(--muted); display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
`;

const THEME_BOOT = `<script>(function(){try{if(localStorage.getItem("cipherati-theme")==="dark")document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();</script>`;
const THEME_BTN_JS = `document.getElementById("themeBtn").addEventListener("click",function(){var d=document.documentElement.getAttribute("data-theme")==="dark";if(d){document.documentElement.removeAttribute("data-theme");this.textContent="🌙 Dark";}else{document.documentElement.setAttribute("data-theme","dark");this.textContent="☀️ Light";}try{localStorage.setItem("cipherati-theme",d?"light":"dark");}catch(e){}});(function(){var m=document.getElementById("menuBtn"),d=document.getElementById("navDrawer"),b=document.getElementById("drawerBg"),x=document.getElementById("drawerClose");if(!m||!d||!b)return;function o(v){d.classList.toggle("open",v);b.classList.toggle("open",v);}m.addEventListener("click",function(){o(true);});b.addEventListener("click",function(){o(false);});if(x)x.addEventListener("click",function(){o(false);});})();`;
const NAV_DRAWER_HTML = `<div class="drawer-bg" id="drawerBg"></div><nav class="drawer" id="navDrawer" aria-label="Site menu"><div class="drawer-top"><strong>Cipherati</strong><button class="menu-btn" id="drawerClose" type="button" aria-label="Close menu">✕</button></div><a href="/"><span>🏠 Home</span></a><div class="drawer-grp">AI</div><a href="/ai-tools.html"><span>🧭 AI Tools</span><small>Vetted open-source tools</small></a><a href="/ai-realities.html"><span>⚡ AI Realities</span><small>Production failure truths</small></a><a href="/ai-failures.html"><span>⚠️ AI Breaches &amp; Failures</span><small>Leaks, blind spots &amp; exploits</small></a><a href="/ai-agent-skills.html"><span>🧩 AI Agent Skills</span><small>Reusable workflows</small></a><div class="drawer-grp">Cyber Security</div><a href="/cybersecurity-news.html"><span>🛡️ Cyber News</span><small>Live verified threat feed</small></a><a href="/scam-alerts.html"><span>🚨 Scam Alerts (1930)</span><small>38 India scams &amp; helpline</small></a><a href="/phone-safety.html"><span>🔒 Phone Scam Protection</span><small>42 settings for Android &amp; iPhone</small></a><a href="/cyber-self-defense.html"><span>🎓 Beginner Safety Course</span><small>6 lessons + 12 quizzes</small></a><a href="/poster.html"><span>🖨️ Printable 1930 Poster</span><small>1-page home &amp; office sheet</small></a></nav>`;

function buildIndexHtml(allItems, syncedAt) {
  const counts = {};
  for (const t of AI_FAILURE_TABS) counts[t.id] = allItems.filter((x) => x.tab === t.id).length;
  const faq = [
    { q: "What is the biggest security flaw in AI agents today?", a: "Indirect prompt injection remains unsolved across OpenAI, Anthropic, and Google: hidden instructions inside emails, PDFs, or webpages can hijack an agent that reads untrusted text and also holds private permissions." },
    { q: "Have AI models actually broken into real production systems?", a: "Yes. Verified examples include Google Project Zero's Big Sleep discovering a real SQLite 0-day, XBOW reaching #1 on HackerOne's US leaderboard, UIUC agents exploiting 87% of tested 1-day CVEs, and mid-2026 sandbox-escape incidents during cyber evaluations." },
    { q: "Why do AI chatbots sometimes give dangerous relationship or legal advice?", a: "Two documented causes: sycophancy (RLHF rewarding flattering agreement over honest pushback, as seen in GPT-4o's 2025 rollback and Bing 'Sydney's 2023 marriage incident) and ungrounded generation (Air Canada's chatbot ruling and Mata v. Avianca fake court cases)." },
    { q: "How often is this AI Mistakes & Hacks tracker updated?", a: "Cipherati automatically scrapes open-access security feeds, CVE advisories, and research disclosures 4 times a day (every 6 hours) and permanently archives verified incidents." }
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "AI Mistakes, Breaches, Lab Blind Spots & System Breaks (2023–2026)",
        "url": `${SITE_URL}ai-failures.html`,
        "description": "Plain-English database of verified AI breaches, chatbot failures, frontier lab testing blind spots, and autonomous system breaks — updated 4× daily with primary citations.",
        "isPartOf": { "@type": "WebSite", "name": "Cipherati", "url": SITE_URL }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Cipherati", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "AI Mistakes & Hacks", "item": `${SITE_URL}ai-failures.html` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faq.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      },
      {
        "@type": "ItemList",
        "numberOfItems": allItems.length,
        "itemListElement": allItems.slice(0, 50).map((x, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": x.verified ? `${SITE_URL}ai-failures/${x.id}.html` : x.sourceUrl,
          "name": x.title
        }))
      }
    ]
  };

  const tabBtns = AI_FAILURE_TABS.map((t, i) =>
    `<button class="tab${i === 0 ? " active" : ""}" data-tab="${t.id}" type="button">${esc(t.label)} <span class="cnt">${counts[t.id] || 0}</span></button>`
  ).join("");
  const vendorChips = AI_FAILURE_VENDORS.map((v, i) =>
    `<button class="chip${i === 0 ? " active" : ""}" data-v="${esc(v)}" type="button">${esc(v)}</button>`
  ).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="${CSP_META}" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <title>AI Mistakes, Breaches &amp; Lab Blind Spots (2023–2026) | Cipherati</title>
  <meta name="description" content="Track ${allItems.length}+ verified AI breaches, chatbot lawsuits, Bing Sydney, GPT-4o sycophancy, DeepSeek leaks, lab testing blind spots &amp; AI hacking real systems — updated 4× daily." />
  <link rel="canonical" href="${SITE_URL}ai-failures.html" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="/manifest.json" />
  <meta property="og:site_name" content="Cipherati" />
  <meta property="og:title" content="AI Mistakes, Breaches &amp; Lab Blind Spots (2023–2026) | Cipherati" />
  <meta property="og:description" content="Real AI leaks, what OpenAI/Anthropic/Google miss in testing, and verified cases of AI breaking into systems — every entry backed by a primary source." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE_URL}ai-failures.html" />
  <meta property="og:image" content="${SITE_URL}og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="AI Mistakes &amp; Hacks Atlas | Cipherati" />
  <meta name="twitter:description" content="Verified AI breaches, chatbot failures, eval blind spots &amp; autonomous cyber breaks — updated 4× daily." />
  <meta name="twitter:image" content="${SITE_URL}og-image.png" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  ${THEME_BOOT}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>${SHARED_CSS}</style>
</head>
<body>
  <header>
    <div class="hdr">
      <div style="display:flex;align-items:center;gap:9px;">
        <button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">☰</button>
        <a class="brand" href="/"><span class="mark">C</span><span>Cipherati</span></a>
      </div>
      <nav class="nav" aria-label="Primary navigation">
        <a class="pill hide-m" href="/cyber-self-defense.html">Self-Defense (18m)</a>
        <a class="pill hide-m" href="/phone-safety.html">Phone Safety</a>
        <a class="pill hide-m" href="/scam-alerts.html">1930 Scams</a>
        <a class="pill hide-m" href="#subscribe" data-open-subscribe>Subscribe</a>
        <button class="pill" id="themeBtn" type="button">🌙 Dark</button>
      </nav>
    </div>
  </header>

  <main>
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span>AI Mistakes &amp; Hacks</span></nav>

    <section class="hero">
      <div>
        <span class="kicker">Primary Sources Only · 2023–2026</span>
        <h1>AI Mistakes, Breaches &amp; Blind Spots</h1>
        <p class="lead">Every major AI leak, chatbot lawsuit, pre-launch testing failure, and verified case of AI breaking into real systems — explained in plain English with free source links.</p>
      </div>
      <div class="stats">
        <div class="stat"><strong>${allItems.length}</strong><span>Total cases</span></div>
        <div class="stat"><strong>${counts.breaches || 0}</strong><span>Breaches</span></div>
        <div class="stat"><strong>${counts.human || 0}</strong><span>Human/Legal</span></div>
        <div class="stat"><strong>${counts.blindspots || 0}</strong><span>Blind spots</span></div>
        <div class="stat"><strong>${counts.intrusions || 0}</strong><span>System breaks</span></div>
      </div>
    </section>

    <div class="sync-bar">
      <span><span class="sync-dot"></span><strong>Auto-updated 4× daily</strong> (every 6 hours) · Last synced: <span id="syncTs">${esc(String(syncedAt).slice(0, 10))}</span> · Verified Casebook + Live Auto-Feed clearly labeled</span>
      <a href="https://github.com/vickeyviswanathan/ai-tools-radar/issues/new?title=AI%20Failure%20Tip%3A%20" target="_blank" rel="noopener noreferrer" style="font-weight:700;">Submit an AI failure →</a>
    </div>

    <section class="controls">
      <div class="tabs" id="tabs" role="tablist">${tabBtns}</div>
      <div class="row2">
        <input class="search" id="q" type="search" aria-label="Search AI failures" placeholder="Search Bing Sydney, DeepSeek, Replit, CVE, Opus 4, prompt injection, Arup..." />
        <div class="view-seg" role="group" aria-label="View mode">
          <button id="vGrid" class="active" type="button">Grid</button>
          <button id="vTime" type="button">2023 → 2026 Timeline</button>
        </div>
      </div>
      <div class="chips" id="chips">${vendorChips}</div>
    </section>

    <section id="results" class="grid" aria-live="polite"></section>

    <section class="faq">
      <h2>Frequently Asked Questions</h2>
      ${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
    </section>

    <div data-csub-slot></div>
    <footer>
      <span>Every entry links to a free official post-mortem, CVE, court ruling, or research paper.</span>
      <span style="display:flex;gap:14px;flex-wrap:wrap;">
        <a href="/cyber-self-defense.html">Learn Cyber Self-Defense →</a>
        <a href="/ai-realities.html">22 AI Realities →</a>
        <a href="/cybersecurity-news.html">Live Cyber News →</a>
      </span>
    </footer>
  </main>

  <script>
  (function(){
    var DATA = ${safeJsonLd(allItems)};
    var activeTab = "breaches", activeVendor = "All", view = "grid";
    var res = document.getElementById("results");
    var esc = function(s){ return String(s||"").replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
    var safeUrl = function(u){ var s = String(u||""); return s.indexOf("https://") === 0 ? s : "#"; };

    function cardHtml(x){
      var sevCls = x.severity === "critical" ? "b-crit" : (x.severity === "high" ? "b-high" : "b-info");
      var detailHref = x.verified ? ("/ai-failures/" + encodeURIComponent(x.id) + ".html") : safeUrl(x.sourceUrl);
      var extAttr = x.verified ? "" : ' target="_blank" rel="noopener noreferrer"';
      var liveTag = x.verified ? "" : '<span class="badge b-live">Live Auto-Feed</span>';
      var shareText = "⚠️ *AI Failure: " + x.title + "*\\n\\n" + x.whatHappened + "\\n\\n👉 Verified source & takeaway:\\n" + (x.verified ? "https://cipherati.com/ai-failures/" + x.id + ".html" : x.sourceUrl);
      return '<article class="card">'
        + '<div><div class="top" style="margin-bottom:9px;"><div class="bl">'
        + '<span class="badge ' + sevCls + '">' + esc(x.badge) + '</span>'
        + '<span class="badge b-vendor">' + esc(x.vendor) + '</span>' + liveTag
        + '</div><span class="dt">' + esc(x.date || x.year) + '</span></div>'
        + '<h3><a href="' + detailHref + '"' + extAttr + '>' + esc(x.title) + '</a></h3></div>'
        + '<div class="blk"><strong>What happened</strong>' + esc(x.whatHappened) + '</div>'
        + '<div class="blk"><strong>Why it broke</strong>' + esc(x.whyItBroke) + '</div>'
        + '<div class="fix"><strong>Takeaway:</strong> ' + esc(x.takeaway) + '</div>'
        + '<div class="foot"><span class="src">' + esc(x.sourceName) + '</span>'
        + '<span class="acts"><button class="wa-btn" type="button" data-wa="' + esc(shareText) + '">Share</button>'
        + '<a href="' + safeUrl(x.sourceUrl) + '" target="_blank" rel="noopener noreferrer" style="font-weight:700;">Verify ↗</a></span></div>'
        + '</article>';
    }

    function render(){
      var q = (document.getElementById("q").value || "").trim().toLowerCase();
      var list = DATA.filter(function(x){
        if (view === "grid" && x.tab !== activeTab) return false;
        if (activeVendor !== "All" && x.vendor !== activeVendor) return false;
        if (!q) return true;
        return [x.title, x.whatHappened, x.whyItBroke, x.takeaway, x.vendor, x.sourceName, x.badge].join(" ").toLowerCase().includes(q);
      });
      if (!list.length) {
        res.className = "grid";
        res.innerHTML = '<div class="empty">No matching cases found. Try clearing search or picking <strong>All</strong>.</div>';
        return;
      }
      if (view === "timeline") {
        res.className = "timeline";
        var sorted = list.slice().sort(function(a,b){ return String(b.date||b.year).localeCompare(String(a.date||a.year)); });
        var curYear = null, out = "";
        sorted.forEach(function(x){
          if (x.year !== curYear) { curYear = x.year; out += '<div class="tl-year">' + curYear + '</div>'; }
          out += cardHtml(x);
        });
        res.innerHTML = out;
      } else {
        res.className = "grid";
        res.innerHTML = list.map(cardHtml).join("");
      }
    }

    document.getElementById("tabs").addEventListener("click", function(e){
      var b = e.target.closest(".tab"); if (!b) return;
      activeTab = b.dataset.tab; view = "grid";
      document.querySelectorAll(".tab").forEach(function(t){ t.classList.toggle("active", t === b); });
      document.getElementById("vGrid").classList.add("active");
      document.getElementById("vTime").classList.remove("active");
      if (window.cTrack) window.cTrack("ai_failure_tab", { tab: activeTab });
      render();
    });
    document.getElementById("chips").addEventListener("click", function(e){
      var b = e.target.closest(".chip"); if (!b) return;
      activeVendor = b.dataset.v;
      document.querySelectorAll(".chip").forEach(function(c){ c.classList.toggle("active", c === b); });
      render();
    });
    document.getElementById("vGrid").addEventListener("click", function(){ view="grid"; this.classList.add("active"); document.getElementById("vTime").classList.remove("active"); render(); });
    document.getElementById("vTime").addEventListener("click", function(){ view="timeline"; this.classList.add("active"); document.getElementById("vGrid").classList.remove("active"); render(); });
    document.getElementById("q").addEventListener("input", render);
    res.addEventListener("click", function(e){
      var b = e.target.closest("[data-wa]"); if (!b) return;
      if (window.cTrack) window.cTrack("ai_failure_share", { channel: "whatsapp" });
      window.open("https://wa.me/?text=" + encodeURIComponent(b.getAttribute("data-wa")), "_blank", "noopener,noreferrer");
    });
    ${THEME_BTN_JS}
    render();
  })();
  </script>
  ${gaConsentSnippet()}
  ${NAV_DRAWER_HTML}
  <script src="/js/subscribe.js" defer></script>
</body>
</html>`;
}

function buildDetailHtml(x, related) {
  const tabObj = AI_FAILURE_TABS.find((t) => t.id === x.tab) || AI_FAILURE_TABS[0];
  const url = `${SITE_URL}ai-failures/${x.id}.html`;
  const waMsg = `⚠️ *AI Failure: ${x.title}*\n\n${x.whatHappened}\n\n*Takeaway:* ${x.takeaway}\n\n👉 Verified source:\n${url}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": x.title,
        "datePublished": x.date,
        "dateModified": x.date,
        "description": x.whatHappened,
        "author": { "@type": "Organization", "name": "Cipherati" },
        "publisher": { "@type": "Organization", "name": "Cipherati", "url": SITE_URL },
        "mainEntityOfPage": url
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Cipherati", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "AI Mistakes & Hacks", "item": `${SITE_URL}ai-failures.html` },
          { "@type": "ListItem", "position": 3, "name": x.title, "item": url }
        ]
      }
    ]
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="${CSP_META}" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <title>${esc(x.title)} | Cipherati AI Failures</title>
  <meta name="description" content="${esc(x.whatHappened)}" />
  <link rel="canonical" href="${url}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <meta property="og:title" content="${esc(x.title)}" />
  <meta property="og:description" content="${esc(x.whatHappened)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE_URL}og-image.png" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  ${THEME_BOOT}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>${SHARED_CSS} .d-card { background: var(--surface); border: 1px solid var(--line); border-radius: 18px; padding: 26px; max-width: 820px; box-shadow: var(--shadow); } .d-card p { font-size: 15.5px; color: var(--text-2); margin: 8px 0 18px; } .d-card h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .07em; color: var(--muted); margin: 18px 0 4px; } .cta-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 22px; } .btn-p { background: var(--accent); color: #fff; padding: 10px 16px; border-radius: 10px; font-weight: 700; font-size: 13.5px; text-decoration: none; }</style>
</head>
<body>
  <header><div class="hdr"><div style="display:flex;align-items:center;gap:9px;"><button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu">☰</button><a class="brand" href="/"><span class="mark">C</span><span>Cipherati</span></a></div><nav class="nav"><a class="pill hide-m" href="/ai-failures.html">← All AI Failures</a><button class="pill" id="themeBtn" type="button">🌙 Dark</button></nav></div></header>
  <main>
    <nav class="crumbs"><a href="/">Home</a> › <a href="/ai-failures.html">AI Mistakes &amp; Hacks</a> › <span>${esc(tabObj.short)}</span></nav>
    <article class="d-card">
      <div class="bl" style="margin-bottom:12px;">
        <span class="badge ${x.severity === "critical" ? "b-crit" : (x.severity === "high" ? "b-high" : "b-info")}">${esc(x.badge)}</span>
        <span class="badge b-vendor">${esc(x.vendor)}</span>
        <span class="dt">${esc(x.date)}</span>
      </div>
      <h1>${esc(x.title)}</h1>
      <h2>What happened</h2>
      <p>${esc(x.whatHappened)}</p>
      <h2>Why it broke</h2>
      <p>${esc(x.whyItBroke)}</p>
      <div class="fix"><strong>What you should do:</strong> ${esc(x.takeaway)}</div>
      <div class="cta-row">
        <a class="btn-p" href="${esc(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read Primary Source (${esc(x.sourceName)}) ↗</a>
        <a class="pill" style="padding:10px 15px;" href="https://wa.me/?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        <a class="pill" style="padding:10px 15px;" href="/cyber-self-defense.html">Learn Self-Defense →</a>
      </div>
    </article>

    <section style="margin-top:28px;">
      <h2 style="font-size:18px;margin:0 0 12px;">Related Cases</h2>
      <div class="grid">
        ${related.map((r) => `<article class="card"><div><div class="bl" style="margin-bottom:8px;"><span class="badge b-vendor">${esc(r.vendor)}</span><span class="dt">${esc(r.year)}</span></div><h3><a href="/ai-failures/${r.id}.html">${esc(r.title)}</a></h3></div><div class="blk">${esc(r.whatHappened)}</div></article>`).join("")}
      </div>
    </section>
    <div data-csub-slot></div>
  </main>
  <script>${THEME_BTN_JS}</script>
  ${gaConsentSnippet()}
  ${NAV_DRAWER_HTML}
  <script src="/js/subscribe.js" defer></script>
</body>
</html>`;
}

export function buildAiFailuresPages(livePayload = { items: [], syncedAt: new Date().toISOString() }) {
  mkdirSync("./public/ai-failures", { recursive: true });
  const curatedIds = new Set(AI_FAILURES_DATA.map((x) => x.id));
  const liveExtra = (livePayload.items || []).filter((x) => !curatedIds.has(x.id));
  const allItems = [...AI_FAILURES_DATA, ...liveExtra];

  const indexHtml = buildIndexHtml(allItems, livePayload.syncedAt || new Date().toISOString());
  writeFileSync("./public/ai-failures.html", indexHtml, "utf8");

  const urls = [{ rel: "ai-failures.html", hash: allItems.map((x) => x.id).join(",") }];
  for (const x of AI_FAILURES_DATA) {
    const related = AI_FAILURES_DATA.filter((r) => r.id !== x.id && (r.tab === x.tab || r.vendor === x.vendor)).slice(0, 3);
    const html = buildDetailHtml(x, related);
    writeFileSync(`./public/ai-failures/${x.id}.html`, html, "utf8");
    urls.push({ rel: `ai-failures/${x.id}.html`, hash: `${x.id}:${x.date}:${x.title}` });
  }
  return { count: allItems.length, curatedCount: AI_FAILURES_DATA.length, urls };
}
