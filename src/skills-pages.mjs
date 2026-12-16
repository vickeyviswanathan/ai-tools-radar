import { mkdirSync, writeFileSync } from "node:fs";

const SHARED_STYLES = `
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0;
      background: #ffffff; color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      line-height: 1.5;
    }
    a { color: inherit; text-decoration: none; }
    .bg-ribbons { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: #ffffff; }
    .orb { position: absolute; border-radius: 9999px; filter: blur(70px); opacity: 0.38; }
    .orb-1 { width: 440px; height: 440px; top: -110px; left: -60px; background: linear-gradient(135deg, #3b82f6, #60a5fa); }
    .orb-2 { width: 400px; height: 400px; top: 80px; right: -80px; background: linear-gradient(135deg, #10b981, #38bdf8); }
    .orb-3 { width: 440px; height: 340px; bottom: -90px; left: 22%; background: linear-gradient(135deg, #f59e0b, #fb7185); opacity: 0.25; }
    .wrap { position: relative; z-index: 10; max-width: 1040px; margin: 0 auto; padding: 28px 20px 64px; }
    .topbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 18px; border-bottom: 1px solid #e2e8f0; }
    .back-link { display: inline-flex; align-items: center; min-height: 36px; font-size: 13px; font-weight: 600; color: #475569; }
    .back-link:hover { color: #020617; }
    .glass-stage {
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%);
      border: 1px solid rgba(255, 255, 255, 0.9);
      box-shadow: 0 20px 50px -22px rgba(15, 23, 42, 0.14);
      border-radius: 24px; padding: 24px;
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.86);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 14px -4px rgba(15, 23, 42, 0.06);
      border-radius: 18px; padding: 20px;
      transition: transform 0.16s ease, border-color 0.16s ease;
    }
    .glass-card:hover { border-color: #cbd5e1; transform: translateY(-1px); }
    .kicker {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      color: #1d4ed8; background: #eff6ff; border: 1px solid #bfdbfe;
      padding: 4px 10px; border-radius: 9999px;
    }
    h1 { margin: 14px 0 10px; font-size: clamp(28px, 4.5vw, 44px); line-height: 1.1; letter-spacing: -0.025em; color: #020617; }
    h2 { margin: 0 0 8px; font-size: 20px; font-weight: 700; color: #020617; }
    .lead { margin: 0; max-width: 660px; font-size: 16px; color: #475569; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 26px; }
    .grid-4 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .split-grab { display: grid; grid-template-columns: 5fr 7fr; gap: 20px; align-items: start; }
    .pill {
      display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 9px;
      border-radius: 9999px; background: #f1f5f9; color: #334155; border: 1px solid #e2e8f0;
    }
    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center; min-height: 38px;
      padding: 8px 16px; border-radius: 12px; border: 0;
      background: #020617; color: #ffffff; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .btn-primary:hover { background: #1e293b; }
    .btn-secondary {
      display: inline-flex; align-items: center; justify-content: center; min-height: 38px;
      padding: 8px 16px; border-radius: 12px; border: 1px solid #cbd5e1;
      background: #ffffff; color: #0f172a; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .btn-secondary:hover { border-color: #94a3b8; }
    .tabs { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 12px; background: #f1f5f9; border: 1px solid #e2e8f0; max-width: 100%; }
    .tab {
      display: inline-flex; align-items: center; min-height: 36px; padding: 7px 13px;
      border-radius: 9px; border: 0; background: transparent; color: #475569;
      font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; flex-shrink: 0;
    }
    .tab.on { background: #ffffff; color: #020617; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08); }
    pre.codebox {
      margin: 0; padding: 14px; border-radius: 14px; border: 1px solid #e2e8f0;
      background: #f8fafc; color: #1e293b; font-size: 12px; line-height: 1.55;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      white-space: pre-wrap; word-break: break-word; max-height: 440px; overflow: auto;
    }
    .flow-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
    .flow-node { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 14px; }
    .flow-node .step { font-size: 11px; font-weight: 700; color: #2563eb; margin-bottom: 4px; }
    .flow-node .title { font-size: 13.5px; font-weight: 700; color: #020617; margin-bottom: 4px; }
    .flow-node .desc { font-size: 12.5px; color: #475569; margin: 0; }
    .ul-clean { margin: 10px 0 16px; padding-left: 18px; color: #334155; font-size: 13.5px; }
    .ul-clean li + li { margin-top: 4px; }
    @media (max-width: 780px) {
      .grid-2, .grid-4, .split-grab, .flow-row { grid-template-columns: minmax(0, 1fr); }
      .glass-stage { padding: 16px; border-radius: 18px; }
      .tabs { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { padding: 7px 10px; font-size: 12px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
  </style>`;

const SKILLS = [
  {
    slug: "cipherati-diagram",
    slash: "/cipherati-diagram",
    badge: "Visual Flowcharts",
    title: "Turn notes, code, or screenshots into one clean HTML flowchart.",
    summary: "Creates a single-file, zero-dependency diagram in plain English by default, with an optional toggle for technical details.",
    bullets: [
      "Plain English first — zero jargon or wall-of-text boxes",
      "Built-in 3-way toggle: Plain English · + Technical · Technical Only",
      "Works offline as one standalone HTML file you can share anywhere"
    ],
    skillMd: `---
name: cipherati-diagram
description: Turn notes, code, or screenshots into a single shareable HTML flowchart in plain English, with an optional + Technical toggle.
---

# Cipherati Diagram (/cipherati-diagram)

1. Read the source workflow, notes, or code first.
2. Group into 3-6 clear steps in plain everyday English (zero jargon).
3. Output one self-contained HTML file (no external CDN dependencies) with:
   - Default view: Plain English labels.
   - 3-way toggle: Plain English | + Technical | Technical Only.
   - Clean mobile stacking (zero horizontal overflow).`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.05em;">Live Demo • Daily Briefing Pipeline</div>
          <div style="font-size:15px;font-weight:700;color:#020617;">Switch detail level without changing the layout</div>
        </div>
        <div class="tabs" role="tablist" aria-label="Diagram detail level">
          <button type="button" role="tab" aria-selected="true" class="tab on" id="d-plain" onclick="setMode('plain')">Plain English</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="d-both" onclick="setMode('both')">+ Technical</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="d-tech" onclick="setMode('tech')">Technical Only</button>
        </div>
      </div>
      <div class="flow-row" id="diagram-nodes"></div>
      <script>
        const nodes = [
          { step: "Step 1", plain: ["Morning Wake-Up", "Runs at 8:07 AM IST automatically (with an 8:15 AM backup)."], both: ["Morning Wake-Up", "GitHub cron (37 2 * * *) + Windows fallback trigger."], tech: ["deploy.yml", "cron: '37 2 * * *' + workflow_dispatch fallback"] },
          { step: "Step 2", plain: ["Pick Real Cyber News", "Drops 2-word stubs, duplicates, and off-topic noise."], both: ["Pick Real Cyber News", "live-cyber-rss.mjs filters >=4 words + \\\\brce\\\\b + dedupe."], tech: ["live-cyber-rss.mjs", "isCyberRelevant() + clusterMap deduplication"] },
          { step: "Step 3", plain: ["Quality Check", "Verifies all pages, links, and sitemap before going live."], both: ["Quality Check", "verify-build.mjs checks 354 URLs + CSP + schema."], tech: ["verify-build.mjs", "npm test gate (exit 0 required before deploy)"] },
          { step: "Step 4", plain: ["Send Once", "Emails subscribers once per day — never twice."], both: ["Send Once", "newsletter-dispatcher.mjs checks Resend sent list first."], tech: ["newsletter-dispatcher.mjs", "GET api.resend.com/emails -> idempotent POST"] }
        ];
        function setMode(m) {
          ['plain','both','tech'].forEach(id => {
            const el = document.getElementById('d-' + id);
            el.className = (id === m ? 'tab on' : 'tab');
            el.setAttribute('aria-selected', id === m ? 'true' : 'false');
          });
          document.getElementById('diagram-nodes').innerHTML = nodes.map(n =>
            '<div class="flow-node"><div class="step">' + n.step + '</div><div class="title">' + n[m][0] + '</div><p class="desc">' + n[m][1] + '</p></div>'
          ).join('');
        }
        setMode('plain');
      </script>`
  },
  {
    slug: "less-is-more-ux",
    slash: "/less-is-more-ux",
    badge: "UI/UX & DPDP Audit",
    title: "Audit and simplify any UI for zero-training usability & DPDP consent.",
    summary: "Finds clutter, keyboard traps, and hidden consent patterns first — then cuts every screen down to one obvious action.",
    bullets: [
      "Audits real code and live mobile/desktop viewports before editing",
      "Enforces 1 dominant action per screen + WCAG 2.2 AA keyboard support",
      "Checks India DPDP Act 2023 plain-language purpose & easy withdrawal"
    ],
    skillMd: `---
name: less-is-more-ux
description: Audit and simplify any UI or workflow for zero-training usability, WCAG 2.2 AA accessibility, and balanced India DPDP Act 2023 consent.
---

# Less is More UI/UX (/less-is-more-ux)

1. Audit first (read code + check mobile 390px and keyboard navigation) before editing.
2. Keep 1 dominant primary action per screen; cut unrequested options and clutter.
3. Require native <button> / keyboard access, visible focus, aria-labels, and inline errors.
4. For consent (India DPDP Act 2023): state purpose in plain words, keep accept/decline balanced, and make withdrawal easy.`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.05em;">Live Demo • Newsletter Signup Card</div>
          <div style="font-size:15px;font-weight:700;color:#020617;">Compare cluttered vs. zero-training + DPDP-clear</div>
        </div>
        <div class="tabs" role="tablist" aria-label="UX comparison">
          <button type="button" role="tab" aria-selected="false" class="tab" id="u-before" onclick="setUx('before')">Before: Cluttered</button>
          <button type="button" role="tab" aria-selected="true" class="tab on" id="u-after" onclick="setUx('after')">After: Less is More</button>
        </div>
      </div>
      <div id="ux-stage" style="margin-top:16px;"></div>
      <script>
        function setUx(mode) {
          const b = document.getElementById('u-before');
          const a = document.getElementById('u-after');
          b.className = (mode === 'before' ? 'tab on' : 'tab');
          a.className = (mode === 'after' ? 'tab on' : 'tab');
          b.setAttribute('aria-selected', mode === 'before' ? 'true' : 'false');
          a.setAttribute('aria-selected', mode === 'after' ? 'true' : 'false');
          document.getElementById('ux-stage').innerHTML = mode === 'before'
            ? '<div class="glass-card" style="border-color:#fecdd3;background:#fff1f2;"><div style="font-size:12px;font-weight:700;color:#be123c;margin-bottom:8px;">3 competing actions • native overlapping tooltip • vague privacy</div><div style="display:flex;flex-wrap:wrap;gap:8px;"><input aria-label="Email before" placeholder="Email" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;flex:1;min-width:140px;"><button type="button" class="btn-secondary">Subscribe</button><button type="button" class="btn-secondary">Preview</button><button type="button" class="btn-secondary">Templates</button></div><p style="margin:8px 0 0;font-size:12px;color:#881337;">Missing what data is stored, overflows on 390px phones, and no inline error message.</p></div>'
            : '<div class="glass-card" style="border-color:#a7f3d0;background:#ecfdf5;"><div style="font-size:12px;font-weight:700;color:#047857;margin-bottom:8px;">1 primary action • clean 390px stack • plain DPDP notice</div><div style="display:flex;flex-wrap:wrap;gap:8px;"><input aria-label="Email after" placeholder="name@company.com" style="padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;flex:1;min-width:180px;background:#fff;"><button type="button" class="btn-primary">Subscribe Free →</button></div><p style="margin:8px 0 0;font-size:12px;color:#065f46;">Used only for the daily 8 AM IST briefing (Google Sheets & Resend). Unsubscribe anytime.</p></div>';
        }
        setUx('after');
      </script>`
  },
  {
    slug: "feynman",
    slash: "/feynman",
    badge: "Plain-English Explainer",
    title: "Explain any codebase, bug, or PDF in plain everyday English.",
    summary: "Cuts through technical jargon in 20 seconds with a 4-part structure: what it is, one analogy, 3–4 steps, and what breaks.",
    bullets: [
      "Zero buzzwords — if a technical term is needed, translates it immediately",
      "Grounded in the real files/code, never guessed from memory",
      "Turns complex audits or incident reports into executive-ready notes"
    ],
    skillMd: `---
name: feynman
description: Explain any codebase, bug, architecture, PDF, or security finding using the Feynman Method (plain words, 1 analogy, 3-4 steps, what breaks).
---

# Feynman Method (/feynman)

Always reply in 4 crisp parts:
1. **What it is:** 1 plain sentence in everyday language.
2. **Everyday analogy:** 1 concrete real-life comparison.
3. **How it works:** 3-4 short numbered steps.
4. **What breaks / why it matters:** 1 practical takeaway.`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.05em;">Live Demo • Pick a Topic</div>
          <div style="font-size:15px;font-weight:700;color:#020617;">Same 4-part plain breakdown every time</div>
        </div>
        <div class="tabs" role="tablist" aria-label="Feynman topic examples">
          <button type="button" role="tab" aria-selected="true" class="tab on" id="f-cron" onclick="setFeynman('cron')">Missed Email</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="f-rce" onclick="setFeynman('rce')">Filter Bug</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="f-keys" onclick="setFeynman('keys')">Keyboard Bug</button>
        </div>
      </div>
      <div class="grid-2" id="feynman-cards" style="margin-top:16px;"></div>
      <script>
        const topics = {
          cron: [
            ["1. What it is", "Your morning email didn't break — the shared alarm clock just skipped ringing today."],
            ["2. Everyday analogy", "Like asking a busy hotel front desk for a 7:00 AM wake-up call; when 10,000 rooms ask at once, some rooms get skipped."],
            ["3. How it works", "1) GitHub runs your job at off-peak minutes. 2) Your laptop backup checks at 8:15 AM. 3) Resend checks if today already went out so nobody gets emailed twice."],
            ["4. What breaks", "If you rely only on a free top-of-the-hour schedule without a backup trigger, mornings get missed silently."]
          ],
          rce: [
            ["1. What it is", "A sanctions story slipped into cyber news because a filter matched three letters inside an ordinary word."],
            ["2. Everyday analogy", "Like blocking the word 'cat' and accidentally throwing out every email containing 'vacation'."],
            ["3. How it works", "1) The filter looked for 'rce' anywhere in a headline. 2) The word 'souRCes' contained 'rce'. 3) Switching to whole-word matching fixed it."],
            ["4. What breaks", "Short abbreviations without word boundaries quietly let off-topic stories through."]
          ],
          keys: [
            ["1. What it is", "Search results looked clickable with a mouse, but keyboard Tab jumped straight past them."],
            ["2. Everyday analogy", "Like painting a door on a wall — it looks like a door, but the handle isn't wired to open."],
            ["3. How it works", "1) Results were plain div boxes. 2) Browsers only stop Tab on real button or link elements. 3) Switching to native button elements fixed keyboard navigation."],
            ["4. What breaks", "Keyboard users accidentally trigger the next button on the page instead of opening their search result."]
          ]
        };
        function setFeynman(k) {
          ['cron','rce','keys'].forEach(id => {
            const el = document.getElementById('f-' + id);
            el.className = (id === k ? 'tab on' : 'tab');
            el.setAttribute('aria-selected', id === k ? 'true' : 'false');
          });
          document.getElementById('feynman-cards').innerHTML = topics[k].map(b =>
            '<div class="glass-card" style="padding:16px;"><div style="font-size:13px;font-weight:700;color:#020617;margin-bottom:4px;">' + b[0] + '</div><p style="margin:0;font-size:13px;color:#475569;">' + b[1] + '</p></div>'
          ).join('');
        }
        setFeynman('cron');
      </script>`
  }
];

function buildHubHtml() {
  const cards = [
    {
      slash: "/cipherati",
      badge: "Engineering Workflow",
      title: "cipherati",
      desc: "Size jobs in 10 seconds, lock scope in BUILD.md, verify with a read-only skeptic, and keep MEMORY.md + HANDOFF.md across sessions.",
      href: "./ai-agent-playbook.html",
      cta: "Open Playbook →"
    },
    {
      slash: "/cipherati-diagram",
      badge: "Visual Flowcharts",
      title: "cipherati-diagram",
      desc: "Turn messy notes, code, or screenshots into one shareable HTML flowchart with a Plain English · + Technical · Technical Only toggle.",
      href: "./skills/cipherati-diagram.html",
      cta: "Open Skill →"
    },
    {
      slash: "/less-is-more-ux",
      badge: "UI/UX & DPDP Audit",
      title: "less-is-more-ux",
      desc: "Audit real UIs first, enforce one primary action per screen, fix mobile & keyboard gaps, and apply balanced India DPDP Act 2023 consent.",
      href: "./skills/less-is-more-ux.html",
      cta: "Open Skill →"
    },
    {
      slash: "/feynman",
      badge: "Plain-English Explainer",
      title: "feynman",
      desc: "Explain any codebase, bug, architecture, or PDF in 20 seconds: what it is, one everyday analogy, 3–4 short steps, and what breaks.",
      href: "./skills/feynman.html",
      cta: "Open Skill →"
    }
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AI Agent Skills | Cipherati</title>
  <meta name="description" content="Four drop-in AI agent skills by Cipherati: engineering workflow, interactive HTML diagrams, zero-training UX & DPDP audits, and Feynman plain-English explainers." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://cipherati.com/ai-agent-skills.html" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  ${SHARED_STYLES}
</head>
<body>
  <div class="bg-ribbons" aria-hidden="true"><div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div></div>
  <main class="wrap">
    <div class="topbar">
      <a href="./index.html" class="back-link">← Back to Cipherati</a>
      <a href="./ai-agent-playbook.html" class="back-link">AI Agent Playbook →</a>
    </div>
    <section style="margin-top:28px;">
      <span class="kicker">Open Agent Toolkit • 4 Drop-In Skills</span>
      <h1>AI Agent Skills</h1>
      <p class="lead">Focused skills that keep coding agents honest, clear, and easy to work with across Antigravity, Claude Code, Cursor, Copilot, and ChatGPT.</p>
    </section>
    <section class="grid-2" aria-label="Available AI Agent Skills">
      ${cards.map(c => `
        <a href="${c.href}" class="glass-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <span class="pill">${c.badge}</span>
              <span style="font-family:ui-monospace,monospace;font-size:12px;font-weight:700;color:#2563eb;">${c.slash}</span>
            </div>
            <h2>${c.title}</h2>
            <p style="margin:0;font-size:14px;color:#475569;">${c.desc}</p>
          </div>
          <div style="font-size:13px;font-weight:700;color:#020617;">${c.cta}</div>
        </a>`).join("")}
    </section>
  </main>
</body>
</html>`;
}

function buildSkillPageHtml(skill) {
  const mdJson = JSON.stringify(skill.skillMd);
  const slugJson = JSON.stringify(skill.slug);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${skill.slug} — AI Agent Skill | Cipherati</title>
  <meta name="description" content="${skill.summary}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://cipherati.com/skills/${skill.slug}.html" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  ${SHARED_STYLES}
</head>
<body>
  <div class="bg-ribbons" aria-hidden="true"><div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div></div>
  <main class="wrap">
    <div class="topbar">
      <a href="../ai-agent-skills.html" class="back-link">← All AI Agent Skills</a>
      <a href="../index.html" class="back-link">Cipherati Home →</a>
    </div>

    <section style="margin-top:26px;">
      <span class="kicker">${skill.badge} • ${skill.slash}</span>
      <h1>${skill.title}</h1>
      <p class="lead">${skill.summary}</p>
      <ul class="ul-clean">
        ${skill.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    </section>

    <section class="glass-stage" style="margin-top:24px;">
      ${skill.demoHtml}
    </section>

    <section class="glass-stage" style="margin-top:24px;">
      <div style="margin-bottom:14px;">
        <h2 style="margin-bottom:4px;">Grab the skill for your AI tool</h2>
        <p style="margin:0;font-size:13.5px;color:#475569;">Plain markdown — inspect every line before saving or copying.</p>
      </div>
      <div class="tabs" role="tablist" aria-label="AI tool selector">
        <button type="button" role="tab" aria-selected="true" class="tab on" id="t-antigravity" onclick="setTool('antigravity')">Antigravity</button>
        <button type="button" role="tab" aria-selected="false" class="tab" id="t-claude" onclick="setTool('claude')">Claude Code</button>
        <button type="button" role="tab" aria-selected="false" class="tab" id="t-cursor" onclick="setTool('cursor')">Cursor / Windsurf</button>
        <button type="button" role="tab" aria-selected="false" class="tab" id="t-copilot" onclick="setTool('copilot')">GitHub Copilot</button>
        <button type="button" role="tab" aria-selected="false" class="tab" id="t-any" onclick="setTool('any')">ChatGPT / Any LLM</button>
      </div>

      <div class="split-grab" style="margin-top:16px;">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div id="t-path" style="font-family:ui-monospace,monospace;font-size:11.5px;font-weight:600;background:#ffffff;border:1px solid #e2e8f0;padding:6px 10px;border-radius:8px;width:fit-content;max-width:100%;overflow-wrap:anywhere;"></div>
          <div id="t-desc" style="font-size:13.5px;color:#475569;"></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px;">
            <button type="button" class="btn-primary" id="dl-btn" onclick="dl()">Download SKILL.md</button>
            <button type="button" class="btn-secondary" id="cp-btn" onclick="cp()">Copy code</button>
          </div>
        </div>
        <div>
          <div id="t-file" style="font-family:ui-monospace,monospace;font-size:11.5px;font-weight:700;color:#475569;margin-bottom:6px;"></div>
          <pre class="codebox" id="t-code"></pre>
        </div>
      </div>
    </section>
  </main>

  <script>
    const SKILL_MD = ${mdJson};
    const SLUG = ${slugJson};
    const BODY = SKILL_MD.replace(/^---[\\s\\S]*?---\\s*/, "");
    const tools = {
      antigravity: {
        path: "~/.gemini/config/skills/" + SLUG + "/SKILL.md",
        desc: "Save as SKILL.md inside your Antigravity skills folder, then invoke " + "/" + SLUG + " anytime.",
        file: "SKILL.md",
        dlLabel: "Download SKILL.md",
        code: SKILL_MD
      },
      claude: {
        path: ".claude/commands/" + SLUG + ".md",
        desc: "Drop into .claude/commands/ inside your project repo to run /" + SLUG + " in Claude Code.",
        file: SLUG + ".md",
        dlLabel: "Download " + SLUG + ".md",
        code: BODY
      },
      cursor: {
        path: ".cursor/rules/" + SLUG + ".mdc",
        desc: "Save inside .cursor/rules/ so Cursor or Windsurf applies it automatically.",
        file: SLUG + ".mdc",
        dlLabel: "Download " + SLUG + ".mdc",
        code: "---\\ndescription: " + SLUG + "\\nalwaysApply: false\\n---\\n\\n" + BODY
      },
      copilot: {
        path: ".github/copilot-instructions.md",
        desc: "Append this section to .github/copilot-instructions.md in your repository.",
        file: "copilot-instructions.md",
        dlLabel: "Download file (.md)",
        code: BODY
      },
      any: {
        path: "Custom Instructions or Chat Prompt",
        desc: "Paste directly into ChatGPT, Gemini, or any LLM when you need this skill.",
        file: SLUG + "-prompt.md",
        dlLabel: "Download prompt (.md)",
        code: BODY
      }
    };
    let active = "antigravity";
    function setTool(k) {
      active = k;
      ["antigravity","claude","cursor","copilot","any"].forEach(id => {
        const el = document.getElementById("t-" + id);
        el.className = (id === k ? "tab on" : "tab");
        el.setAttribute("aria-selected", id === k ? "true" : "false");
      });
      const t = tools[k];
      document.getElementById("t-path").textContent = t.path;
      document.getElementById("t-desc").textContent = t.desc;
      document.getElementById("t-file").textContent = t.file;
      document.getElementById("t-code").textContent = t.code;
      document.getElementById("dl-btn").textContent = t.dlLabel;
    }
    function dl() {
      const t = tools[active];
      const b = new Blob([t.code], { type: "text/markdown;charset=utf-8" });
      const u = URL.createObjectURL(b);
      const a = document.createElement("a");
      a.href = u; a.download = t.file;
      document.body.appendChild(a); a.click();
      document.body.removeChild(a); URL.revokeObjectURL(u);
    }
    function cp() {
      const t = tools[active];
      navigator.clipboard.writeText(t.code).then(() => {
        const b = document.getElementById("cp-btn");
        b.textContent = "Copied";
        setTimeout(() => { b.textContent = "Copy code"; }, 1500);
      });
    }
    setTool("antigravity");
  </script>
</body>
</html>`;
}

export function buildSkillsPages() {
  mkdirSync("./public/skills", { recursive: true });
  const hubHtml = buildHubHtml();
  writeFileSync("./public/ai-agent-skills.html", hubHtml, "utf8");
  const pages = [{ rel: "ai-agent-skills.html", html: hubHtml }];
  for (const s of SKILLS) {
    const html = buildSkillPageHtml(s);
    const rel = `skills/${s.slug}.html`;
    writeFileSync(`./public/${rel}`, html, "utf8");
    pages.push({ rel, html });
  }
  return pages;
}
