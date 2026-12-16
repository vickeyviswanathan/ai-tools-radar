import { mkdirSync, writeFileSync } from "node:fs";

const SHARED_STYLES = `
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0; padding: 0;
      background: #ffffff; color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      line-height: 1.55;
    }
    a { color: inherit; text-decoration: none; }
    .bg-ribbons { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: #ffffff; }
    .orb { position: absolute; border-radius: 9999px; filter: blur(75px); opacity: 0.36; }
    .orb-1 { width: 460px; height: 460px; top: -120px; left: -70px; background: linear-gradient(135deg, #3b82f6, #60a5fa); }
    .orb-2 { width: 420px; height: 420px; top: 90px; right: -80px; background: linear-gradient(135deg, #10b981, #38bdf8); }
    .orb-3 { width: 440px; height: 340px; bottom: -90px; left: 20%; background: linear-gradient(135deg, #f59e0b, #fb7185); opacity: 0.24; }
    .wrap { position: relative; z-index: 10; max-width: 1060px; margin: 0 auto; padding: 24px 20px 72px; }
    .nav-shell {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;
    }
    .breadcrumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: #64748b; }
    .breadcrumbs a { color: #334155; padding: 4px 6px; border-radius: 6px; }
    .breadcrumbs a:hover { background: #f1f5f9; color: #020617; }
    .breadcrumbs .cur { color: #020617; font-weight: 700; }
    .skill-switcher { display: flex; flex-wrap: wrap; gap: 6px; }
    .sw-pill {
      display: inline-flex; align-items: center; min-height: 34px; padding: 5px 11px;
      border-radius: 9999px; font-size: 12px; font-weight: 600;
      background: rgba(255,255,255,0.85); border: 1px solid #e2e8f0; color: #475569;
    }
    .sw-pill:hover { border-color: #cbd5e1; color: #020617; }
    .sw-pill.active { background: #020617; border-color: #020617; color: #ffffff; }
    .glass-stage {
      background: rgba(255, 255, 255, 0.74);
      backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%);
      border: 1px solid rgba(255, 255, 255, 0.92);
      box-shadow: 0 20px 50px -22px rgba(15, 23, 42, 0.14);
      border-radius: 24px; padding: 26px;
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 14px -4px rgba(15, 23, 42, 0.06);
      border-radius: 18px; padding: 18px;
      transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .glass-card:hover { border-color: #cbd5e1; }
    .kicker {
      display: inline-flex; align-items: center; gap: 8px;
      font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      color: #1d4ed8; background: #eff6ff; border: 1px solid #bfdbfe;
      padding: 4px 10px; border-radius: 9999px;
    }
    h1 { margin: 14px 0 10px; font-size: clamp(28px, 4.4vw, 44px); line-height: 1.08; letter-spacing: -0.025em; color: #020617; }
    h2 { margin: 0 0 8px; font-size: 20px; font-weight: 700; color: #020617; }
    .lead { margin: 0; max-width: 680px; font-size: 16px; color: #475569; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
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
    /* Layered Diagram Styles */
    .lanes-grid { display: grid; grid-template-columns: 1fr 28px 1fr 28px 1fr; gap: 0; align-items: stretch; margin-top: 16px; }
    .lane {
      border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 10px;
      border: 1px solid #cbd5e1; background: rgba(248, 250, 252, 0.85);
    }
    .lane-blue { border-color: #bfdbfe; background: rgba(239, 246, 255, 0.65); }
    .lane-amber { border-color: #fde68a; background: rgba(255, 251, 235, 0.65); }
    .lane-emerald { border-color: #a7f3d0; background: rgba(236, 253, 245, 0.65); }
    .lane-hdr { font-size: 11px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; color: #334155; }
    .d-node {
      width: 100%; text-align: left; font: inherit; cursor: pointer;
      background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 11px 12px;
      transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
    }
    .d-node:hover { border-color: #64748b; transform: translateY(-1px); }
    .d-node.sel { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14); }
    .d-node-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 3px; }
    .d-node-title { font-size: 13px; font-weight: 700; color: #020617; }
    .d-node-badge { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 9999px; background: #eff6ff; color: #1d4ed8; }
    .d-node-sub { font-size: 12px; color: #475569; margin: 0; }
    .lane-arrow { display: flex; align-items: center; justify-content: center; color: #2563eb; font-weight: 800; font-size: 18px; pointer-events: none; width: 28px; height: 28px; margin: auto; }
    .feedback-bar {
      margin-top: 12px; padding: 9px 14px; border-radius: 12px;
      border: 1.5px dashed #fda4af; background: #fff1f2; color: #be123c;
      font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    }
    .inspector {
      margin-top: 14px; padding: 16px; border-radius: 14px;
      background: #ffffff; border: 1px solid #cbd5e1;
      display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px;
    }
    @media (max-width: 820px) {
      .grid-2, .grid-3, .split-grab, .lanes-grid { grid-template-columns: minmax(0, 1fr); }
      .lane-arrow { padding: 6px 0; transform: rotate(90deg); }
      .glass-stage { padding: 16px; border-radius: 18px; }
      .tabs { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; width: 100%; }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { padding: 7px 8px; font-size: 11.5px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
  </style>`;

function renderTopNav(currentSlug, currentLabel) {
  const items = [
    { slug: "cipherati", label: "cipherati", href: currentSlug === "hub" ? "./ai-agent-playbook.html" : "../ai-agent-playbook.html" },
    { slug: "cipherati-diagram", label: "cipherati-diagram", href: currentSlug === "hub" ? "./skills/cipherati-diagram.html" : "./cipherati-diagram.html" },
    { slug: "less-is-more-ux", label: "less-is-more-ux", href: currentSlug === "hub" ? "./skills/less-is-more-ux.html" : "./less-is-more-ux.html" },
    { slug: "feynman", label: "feynman", href: currentSlug === "hub" ? "./skills/feynman.html" : "./feynman.html" }
  ];
  const homeHref = currentSlug === "hub" ? "./index.html" : "../index.html";
  const hubHref = currentSlug === "hub" ? "./ai-agent-skills.html" : "../ai-agent-skills.html";

  return `
    <header class="nav-shell">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="${homeHref}">Cipherati</a>
        <span aria-hidden="true">/</span>
        ${currentSlug === "hub"
          ? `<span class="cur">AI Agent Skills</span>`
          : `<a href="${hubHref}">AI Agent Skills</a><span aria-hidden="true">/</span><span class="cur">${currentLabel}</span>`}
      </nav>
      <div class="skill-switcher" aria-label="Switch skill">
        ${items.map(it => `<a href="${it.href}" class="sw-pill${currentSlug === it.slug ? " active" : ""}">${it.label}</a>`).join("")}
      </div>
    </header>`;
}

const SKILLS = [
  {
    slug: "cipherati-diagram",
    slash: "/cipherati-diagram",
    badge: "Visual Flowcharts",
    title: "Turn messy notes, code, or screenshots into one clear HTML diagram.",
    summary: "Compiles any system or workflow into a standalone offline HTML file — plain English by default, with interactive node inspection and an instant technical toggle.",
    problems: [
      { title: "1. Wall of jargon", desc: "Raw AI Mermaid charts dump table IDs and acronyms that non-engineers cannot read." },
      { title: "2. Dead static images", desc: "Screenshots break on mobile and never let a CTO click a box to inspect how it works." },
      { title: "3. Broken arrows", desc: "Unstructured diagrams cross lines and hide failure/retry loops." }
    ],
    skillMd: `---
name: cipherati-diagram
description: Turn any plain-English workflow, notes, code, or uploaded diagram screenshot into a single-file, shareable HTML flowchart or architecture diagram with Plain English, + Technical, and Technical Only modes.
---

# Cipherati Diagram (/cipherati-diagram)

1. Read the notes, codebase, or screenshot first.
2. Group into clean stages (Layered Architecture with swimlanes & feedback loops, or Left-to-Right Pipeline).
3. Use Feynman Plain English on every front-facing label (zero raw IDs or jargon).
4. Keep technical specs (files, APIs, SQL/JSON keys) inside optional technical fields powering a 3-way toggle (Plain English | + Technical | Technical Only) and click-to-inspect drawer.
5. Output one standalone HTML file that works offline and stacks cleanly on mobile.`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#2563eb;text-transform:uppercase;letter-spacing:0.06em;">Interactive Layered Architecture Demo</div>
          <h2 style="margin:2px 0 0;">Click any box to inspect it — or switch technical depth</h2>
        </div>
        <div class="tabs" role="tablist" aria-label="Diagram detail level">
          <button type="button" role="tab" aria-selected="true" class="tab on" id="d-plain" onclick="setMode('plain')">Plain English</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="d-both" onclick="setMode('both')">+ Technical</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="d-tech" onclick="setMode('tech')">Technical Only</button>
        </div>
      </div>

      <div class="lanes-grid" id="diagram-lanes"></div>
      <div class="feedback-bar" id="feedback-bar"></div>
      <div class="inspector" id="node-inspector" aria-live="polite"></div>

      <script>
        const lanes = [
          {
            cls: "lane lane-blue",
            hdr: "1. Plan & Guard",
            nodes: [
              { id: "boot", badge: "Auto", plain: ["Morning Memory", "Loads yesterday's notes and standing rules."], tech: ["session_boot.py", "Injects MEMORY.md + HANDOFF.md on boot"], detailPlain: "Starts every session warm so the agent already knows your repo rules and preferences.", detailTech: "hooks/session_boot.py reads plugin MEMORY.md (max 1200 chars) + workspace HANDOFF.md & BUILD.md." },
              { id: "plan", badge: "1-Gate", plain: ["1-Page Plan", "Asks 2–4 questions and locks file lanes."], tech: ["BUILD.md Contract", "Goal, OWNS, NEVER, DONE WHEN + Go gate"], detailPlain: "Stops the agent from guessing on big tasks by agreeing on scope and checks first.", detailTech: "Skips questionnaires on tiny tweaks; writes BUILD.md and waits for explicit Go on multi-file work." }
            ]
          },
          {
            cls: "lane lane-amber",
            hdr: "2. Build & Shield",
            nodes: [
              { id: "workers", badge: "Parallel", plain: ["Separate Work Lanes", "Each worker edits only its assigned files."], tech: ["/swarm · branch", "4-line brief isolates OWNS/NEVER per worker"], detailPlain: "Prevents two agents from overwriting each other's code at the same time.", detailTech: "Uses workspace='branch' and pre_tool_shield.py to block edits outside OWNS or inside NEVER." },
              { id: "shield", badge: "Safety", plain: ["Secret Blocker", "Stops API keys from ever being saved to code."], tech: ["pre_tool_shield.py", "PreToolUse regex blocks AKIA/AIza/ghp_/sk-"], detailPlain: "Catches leaked passwords or keys before they ever reach git.", detailTech: "Deterministic Python hook ($0) inspects write_file/edit_file payloads before execution." }
            ]
          },
          {
            cls: "lane lane-emerald",
            hdr: "3. Verify & Ship",
            nodes: [
              { id: "skeptic", badge: "Read-Only", plain: ["Independent Checker", "Fresh reviewer re-runs real tests."], tech: ["agents/skeptic.md", "Read-only subagent: APPROVED or BOUNCED"], detailPlain: "The builder never grades its own homework — a separate checker verifies every claim.", detailTech: "Cannot edit files; opens cited file:line and re-runs test/build commands." },
              { id: "gate", badge: "Ship", plain: ["Final Receipt Gate", "Blocks 'Done' if checks haven't passed."], tech: ["stop_receipt_gate.py", "Verifies real test receipt before closing"], detailPlain: "Guarantees you never get 'Everything works!' on broken code.", detailTech: "Stop hook checks for verified command/build proof and updates HANDOFF.md." }
            ]
          }
        ];

        let dMode = "plain";
        let selectedId = "skeptic";
        let showTechInDrawer = false;

        function findNode(id) {
          for (const l of lanes) for (const n of l.nodes) if (n.id === id) return n;
          return lanes[0].nodes[0];
        }

        function renderDiagram() {
          const grid = document.getElementById("diagram-lanes");
          let html = "";
          lanes.forEach((lane, idx) => {
            html += '<div class="' + lane.cls + '"><div class="lane-hdr">' + lane.hdr + '</div>';
            lane.nodes.forEach(n => {
              const title = dMode === "tech" ? n.tech[0] : n.plain[0];
              const sub = dMode === "plain" ? n.plain[1] : (dMode === "both" ? n.plain[1] + ' · ' + n.tech[0] : n.tech[1]);
              html += '<button type="button" class="d-node' + (selectedId === n.id ? ' sel' : '') + '" onclick="pickNode(\\'' + n.id + '\\')">' +
                '<div class="d-node-top"><span class="d-node-title">' + title + '</span><span class="d-node-badge">' + n.badge + '</span></div>' +
                '<p class="d-node-sub">' + sub + '</p></button>';
            });
            html += '</div>';
            if (idx < lanes.length - 1) html += '<div class="lane-arrow" aria-hidden="true">→</div>';
          });
          grid.innerHTML = html;

          document.getElementById("feedback-bar").innerHTML = dMode === "tech"
            ? '<span>↺ Feedback Loop: VERDICT: BOUNCED or 2x check failure → return to Lane 2</span><span>Zero silent skips</span>'
            : '<span>↺ Feedback Loop: If the independent checker finds a bug → loops back to Lane 2 to fix</span><span>No fake "Done"</span>';

          const cur = findNode(selectedId);
          const showTech = dMode !== "plain" || showTechInDrawer;
          document.getElementById("node-inspector").innerHTML =
            '<div style="flex:1;min-width:220px;">' +
              '<div style="font-size:11px;font-weight:700;color:#2563eb;text-transform:uppercase;">Selected Step • ' + cur.badge + '</div>' +
              '<div style="font-size:15px;font-weight:700;color:#020617;margin:2px 0 4px;">' + (dMode === "tech" ? cur.tech[0] : cur.plain[0]) + '</div>' +
              '<p style="margin:0;font-size:13.5px;color:#334155;">' + (showTech ? cur.detailTech : cur.detailPlain) + '</p>' +
            '</div>' +
            (dMode === "plain"
              ? '<button type="button" class="btn-secondary" onclick="toggleDrawerTech()">' + (showTechInDrawer ? 'Hide technical details' : 'Show technical details') + '</button>'
              : '');
        }

        function setMode(m) {
          dMode = m;
          ['plain','both','tech'].forEach(id => {
            const el = document.getElementById('d-' + id);
            el.className = (id === m ? 'tab on' : 'tab');
            el.setAttribute('aria-selected', id === m ? 'true' : 'false');
          });
          renderDiagram();
        }
        function pickNode(id) { selectedId = id; renderDiagram(); }
        function toggleDrawerTech() { showTechInDrawer = !showTechInDrawer; renderDiagram(); }
        renderDiagram();
      </script>`
  },
  {
    slug: "less-is-more-ux",
    slash: "/less-is-more-ux",
    badge: "UI/UX & DPDP Audit",
    title: "Audit and simplify any UI for zero-training usability & DPDP consent.",
    summary: "Finds clutter, mobile overflows, and keyboard traps by reading real code first — then cuts every screen down to one obvious primary action.",
    problems: [
      { title: "1. Competing primary actions", desc: "Three buttons fighting for attention on one card leave first-time users guessing." },
      { title: "2. Desktop-only layouts", desc: "Headers and forms that look fine at 1440px clip off-screen on 390px phones." },
      { title: "3. Unclear privacy & traps", desc: "Clickable divs break keyboard Tab, and vague 'Subscribe' boxes hide what data is stored." }
    ],
    skillMd: `---
name: less-is-more-ux
description: Less is More UI/UX methodology. Audits existing interfaces first, enforces one dominant primary action, WCAG 2.2 AA accessibility, mobile reflow, and balanced India DPDP Act 2023 consent.
---

# Less is More UI/UX (/less-is-more-ux)

1. Audit first (read code + check live desktop/mobile & keyboard) before editing.
2. One dominant primary action per screen; minimum fields, clicks, and typing.
3. Plain language, visible loading/empty/success/error states, and reversible actions.
4. WCAG 2.2 AA: native <button>/<a> elements, aria-labels, visible focus, 390px mobile reflow, prefers-reduced-motion.
5. India DPDP Act 2023: state purpose in plain words, keep accept/decline balanced, make withdrawal as easy as opting in.`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#047857;text-transform:uppercase;letter-spacing:0.06em;">Interactive UX &amp; DPDP Simulator</div>
          <h2 style="margin:2px 0 0;">See how the audit simplifies real screens</h2>
        </div>
        <div class="tabs" role="tablist" aria-label="UX simulator views">
          <button type="button" role="tab" aria-selected="true" class="tab on" id="u-flow" onclick="setUxTab('flow')">Before / After</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="u-matrix" onclick="setUxTab('matrix')">UX Audit</button>
          <button type="button" role="tab" aria-selected="false" class="tab" id="u-dpdp" onclick="setUxTab('dpdp')">DPDP Consent</button>
        </div>
      </div>
      <div id="ux-stage" style="margin-top:16px;"></div>
      <script>
        function setUxTab(t) {
          ['flow','matrix','dpdp'].forEach(id => {
            const el = document.getElementById('u-' + id);
            el.className = (id === t ? 'tab on' : 'tab');
            el.setAttribute('aria-selected', id === t ? 'true' : 'false');
          });
          const el = document.getElementById('ux-stage');
          if (t === 'flow') {
            el.innerHTML =
              '<div class="grid-2">' +
                '<div class="glass-card" style="border-color:#fecdd3;background:#fff1f2;">' +
                  '<div style="font-size:11px;font-weight:800;color:#be123c;text-transform:uppercase;margin-bottom:8px;">Before (Fails Audit)</div>' +
                  '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;"><input aria-label="Before email" placeholder="Email" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;flex:1;min-width:120px;"><button type="button" class="btn-secondary">Subscribe</button><button type="button" class="btn-secondary">Preview</button><button type="button" class="btn-secondary">Templates</button></div>' +
                  '<ul style="margin:0;padding-left:16px;font-size:12.5px;color:#881337;"><li>3 buttons compete for the click</li><li>Overflows past 390px phone edge</li><li>Native tooltip hides text below on error</li></ul>' +
                '</div>' +
                '<div class="glass-card" style="border-color:#a7f3d0;background:#ecfdf5;">' +
                  '<div style="font-size:11px;font-weight:800;color:#047857;text-transform:uppercase;margin-bottom:8px;">After (Less is More)</div>' +
                  '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;"><input aria-label="After email" placeholder="name@company.com" style="padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;flex:1;min-width:160px;background:#fff;"><button type="button" class="btn-primary">Subscribe Free →</button></div>' +
                  '<p style="margin:0 0 8px;font-size:12px;color:#065f46;">Used only for the daily 8 AM IST briefing (Google Sheets &amp; Resend). Unsubscribe anytime.</p>' +
                  '<div style="font-size:12px;font-weight:600;color:#047857;">✓ 1 primary action · ✓ Stacks cleanly at 390px · ✓ Inline error feedback</div>' +
                '</div>' +
              '</div>';
          } else if (t === 'matrix') {
            el.innerHTML =
              '<div class="grid-2">' +
                '<div class="glass-card"><div style="font-weight:700;color:#020617;margin-bottom:4px;">Cognitive Simplicity</div><p style="margin:0;font-size:13px;color:#475569;">1 dominant action per screen. Hide advanced options behind progressive disclosure.</p></div>' +
                '<div class="glass-card"><div style="font-weight:700;color:#020617;margin-bottom:4px;">Keyboard &amp; Semantics</div><p style="margin:0;font-size:13px;color:#475569;">Never put onclick on a div. Use native button/a tags, aria-labels, and Escape to close modals.</p></div>' +
                '<div class="glass-card"><div style="font-weight:700;color:#020617;margin-bottom:4px;">Visible States</div><p style="margin:0;font-size:13px;color:#475569;">Define loading, empty, success, and inline error states — each with a clear next step.</p></div>' +
                '<div class="glass-card"><div style="font-weight:700;color:#020617;margin-bottom:4px;">Responsive Reflow</div><p style="margin:0;font-size:13px;color:#475569;">Zero horizontal scroll at 390px. Rethink stacks instead of shrinking desktop tables.</p></div>' +
              '</div>';
          } else {
            el.innerHTML =
              '<div class="grid-2">' +
                '<div class="glass-card" style="border-color:#fecdd3;background:#fff1f2;"><div style="font-weight:700;color:#be123c;margin-bottom:6px;">Avoid Dark Patterns</div><p style="margin:0;font-size:13px;color:#881337;">Pre-checked boxes, bundled terms, hiding where data is stored, or making unsubscribe harder than subscribing.</p></div>' +
                '<div class="glass-card" style="border-color:#a7f3d0;background:#ecfdf5;"><div style="font-weight:700;color:#047857;margin-bottom:6px;">DPDP-Aligned Pattern</div><p style="margin:0;font-size:13px;color:#065f46;">Plain-language purpose at collection, balanced Accept/Decline, and 1-click withdrawal (flag final copy for legal counsel).</p></div>' +
              '</div>';
          }
        }
        setUxTab('flow');
      </script>`
  },
  {
    slug: "feynman",
    slash: "/feynman",
    badge: "Plain-English Explainer",
    title: "Explain any codebase, bug, or PDF in plain everyday English.",
    summary: "Replaces jargon-heavy AI essays with a crisp 20-second, 4-part breakdown: what it is, one analogy, 3 steps, and what breaks.",
    problems: [
      { title: "1. Jargon soup", desc: "Models explain bugs using five more acronyms instead of plain everyday words." },
      { title: "2. Buried lead", desc: "A busy CTO or CISO reads 4 paragraphs before finding what actually broke." },
      { title: "3. No mental model", desc: "Without one concrete analogy, teams forget how the system behaves a week later." }
    ],
    skillMd: `---
name: feynman
description: Explain any codebase, bug, architecture, PDF, or security finding using the Feynman Method (plain words, 1 analogy, 3-4 steps, what breaks).
---

# Feynman Method (/feynman)

Teach any technical topic so a smart non-specialist understands it in 20 seconds:
1. **What it is:** 1 plain sentence in everyday language.
2. **Everyday analogy:** 1 concrete real-life comparison.
3. **How it works:** 3–4 short numbered steps (skip implementation noise).
4. **What breaks / why it matters:** 1 practical takeaway.`,
    demoHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;letter-spacing:0.06em;">Interactive Before vs. After Demo</div>
          <h2 style="margin:2px 0 0;">Pick a real bug and compare Default AI vs. Feynman</h2>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <div class="tabs" role="tablist" aria-label="Feynman topic examples">
            <button type="button" role="tab" aria-selected="true" class="tab on" id="f-cron" onclick="setFeynman('cron')">Missed Email</button>
            <button type="button" role="tab" aria-selected="false" class="tab" id="f-rce" onclick="setFeynman('rce')">Filter Bug</button>
            <button type="button" role="tab" aria-selected="false" class="tab" id="f-keys" onclick="setFeynman('keys')">Keyboard Bug</button>
          </div>
          <button type="button" class="btn-secondary" id="f-mode-btn" onclick="toggleJargon()">Compare Jargon Mode</button>
        </div>
      </div>
      <div id="feynman-stage" style="margin-top:16px;"></div>
      <script>
        const topics = {
          cron: {
            jargon: "The GitHub Actions workflow_dispatch endpoint was uninvoked because the UTC-aligned cron scheduler experienced runner contention on shared multi-tenant runners, causing silent schedule eviction prior to Resend API idempotency verification.",
            parts: [
              ["1. What it is", "Your morning email didn't break — the shared alarm clock just skipped ringing today."],
              ["2. Everyday analogy", "Like asking a busy hotel front desk for a 7:00 AM wake-up call; when 10,000 rooms ask at once, some rooms get skipped."],
              ["3. How it works", "1) GitHub runs at off-peak minutes. 2) Your laptop backup checks at 8:15 AM. 3) Resend checks if today already went out so nobody gets emailed twice."],
              ["4. What breaks", "Relying only on a free top-of-the-hour schedule without a backup trigger causes silent missed mornings."]
            ]
          },
          rce: {
            jargon: "Substring matching inside isCyberRelevant() lacked regex word-boundary anchors around the 3-character RCE token, yielding false-positive ingestion of geopolitical sanctions articles containing lexical substrings.",
            parts: [
              ["1. What it is", "A sanctions story slipped into cyber news because a filter matched three letters inside an ordinary word."],
              ["2. Everyday analogy", "Like blocking the word 'cat' and accidentally throwing out every email containing 'vacation'."],
              ["3. How it works", "1) The filter looked for 'rce' anywhere in a headline. 2) The word 'souRCes' contained 'rce'. 3) Switching to whole-word matching fixed it."],
              ["4. What breaks", "Short abbreviations without word boundaries quietly let off-topic stories through."]
            ]
          },
          keys: {
            jargon: "Interactive omnibox DOM nodes were instantiated as non-semantic div elements lacking tabindex='0' and keydown event delegation, breaking WAI-ARIA keyboard traversal and shifting focus to the adjacent push-notification control.",
            parts: [
              ["1. What it is", "Search results looked clickable with a mouse, but keyboard Tab jumped straight past them."],
              ["2. Everyday analogy", "Like painting a door on a wall — it looks like a door, but the handle isn't wired to open."],
              ["3. How it works", "1) Results were plain div boxes. 2) Browsers only stop Tab on real button or link elements. 3) Switching to native button elements fixed keyboard navigation."],
              ["4. What breaks", "Keyboard users accidentally trigger the next button on the page instead of opening their search result."]
            ]
          }
        };
        let curTopic = 'cron';
        let showJargon = false;
        function renderFeynman() {
          const stage = document.getElementById('feynman-stage');
          const btn = document.getElementById('f-mode-btn');
          btn.textContent = showJargon ? 'Show Feynman 4-Part' : 'Compare Jargon Mode';
          if (showJargon) {
            stage.innerHTML = '<div class="glass-card" style="border-color:#fecdd3;background:#fff1f2;"><div style="font-size:11px;font-weight:800;color:#be123c;text-transform:uppercase;margin-bottom:6px;">Typical AI Jargon (Hard to Scan)</div><p style="margin:0;font-size:14px;color:#881337;">' + topics[curTopic].jargon + '</p></div>';
          } else {
            stage.innerHTML = '<div class="grid-2">' + topics[curTopic].parts.map(b =>
              '<div class="glass-card"><div style="font-size:13px;font-weight:700;color:#020617;margin-bottom:4px;">' + b[0] + '</div><p style="margin:0;font-size:13.5px;color:#475569;">' + b[1] + '</p></div>'
            ).join('') + '</div>';
          }
        }
        function setFeynman(k) {
          curTopic = k;
          showJargon = false;
          ['cron','rce','keys'].forEach(id => {
            const el = document.getElementById('f-' + id);
            el.className = (id === k ? 'tab on' : 'tab');
            el.setAttribute('aria-selected', id === k ? 'true' : 'false');
          });
          renderFeynman();
        }
        function toggleJargon() { showJargon = !showJargon; renderFeynman(); }
        renderFeynman();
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
      desc: "Turn messy notes, code, or screenshots into one shareable HTML flowchart with swimlanes, click-to-inspect details, and a 3-way technical toggle.",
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
    ${renderTopNav("hub", "AI Agent Skills")}
    <section style="margin-top:28px;">
      <span class="kicker">Open Agent Toolkit • 4 Drop-In Skills</span>
      <h1>AI Agent Skills</h1>
      <p class="lead">Focused skills that keep coding agents honest, clear, and easy to work with across Antigravity, Claude Code, Cursor, Copilot, and ChatGPT.</p>
    </section>
    <section class="grid-2" style="margin-top:26px;" aria-label="Available AI Agent Skills">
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
    ${renderTopNav(skill.slug, skill.slug)}

    <section style="margin-top:26px;">
      <span class="kicker">${skill.badge} • ${skill.slash}</span>
      <h1>${skill.title}</h1>
      <p class="lead">${skill.summary}</p>
    </section>

    <section class="grid-3" style="margin-top:22px;" aria-label="Why this skill exists">
      ${skill.problems.map(p => `
        <div class="glass-card">
          <div style="font-size:13px;font-weight:700;color:#020617;margin-bottom:4px;">${p.title}</div>
          <p style="margin:0;font-size:13px;color:#475569;">${p.desc}</p>
        </div>`).join("")}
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
          <div class="glass-card" style="padding:12px 14px;font-size:12.5px;color:#334155;">
            <strong style="color:#020617;">60-Second Start:</strong> Save the file at the path above, open a new chat, and type <code>${skill.slash}</code>.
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
