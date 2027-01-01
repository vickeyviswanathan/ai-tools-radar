/* Cipherati Shared Hamburger Slide-Out Menu — Grouped into AI & Cyber Security */
(() => {
  if (window.__CIPHERATI_NAV_DRAWER__ || document.getElementById("app-sidebar") || document.getElementById("menuBtn")) return;
  window.__CIPHERATI_NAV_DRAWER__ = true;

  const GROUPS = [
    { heading: "", items: [["/", "🏠 Home", ""]] },
    {
      heading: "AI",
      items: [
        ["/ai-tools.html", "🧭 AI Tools", "Vetted open-source tools"],
        ["/ai-realities.html", "⚡ AI Realities", "Production failure truths"],
        ["/ai-failures.html", "⚠️ AI Breaches & Failures", "Leaks, blind spots & exploits"],
        ["/ai-agent-skills.html", "🧩 AI Agent Skills", "Reusable workflows"]
      ]
    },
    {
      heading: "Cyber Security",
      items: [
        ["/cybersecurity-news.html", "🛡️ Cyber News", "Live verified threat feed"],
        ["/scam-alerts.html", "🚨 Scam Alerts (1930)", "38 India scams & helpline"],
        ["/phone-safety.html", "🔒 Phone Scam Protection", "43 settings for Android & iPhone"],
        ["/cyber-self-defense.html", "🎓 Beginner Safety Course", "6 lessons + 12 quizzes"],
        ["/poster.html", "🖨️ Printable 1930 Poster", "1-page home & office sheet"]
      ]
    }
  ];

  function init() {
    if (document.getElementById("menuBtn")) return;
    const brand = document.querySelector("header a.brand, header .brand, .topbar a.brand");
    if (!brand || !brand.parentElement) return;

    const st = document.createElement("style");
    st.textContent = `
      .c-menu-btn{width:34px;height:34px;border-radius:9px;border:1px solid var(--line,#e2e8f0);background:var(--surface-2,var(--surface-subtle,#f1f5f9));color:var(--text,var(--ink,#0f172a));font-size:17px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:8px}
      .c-drawer-bg{position:fixed;inset:0;z-index:9990;background:rgba(15,23,42,.45);display:none}
      .c-drawer-bg.open{display:block}
      .c-drawer{position:fixed;top:0;left:0;bottom:0;z-index:9991;width:288px;max-width:85vw;background:var(--surface,var(--card,#fff));color:var(--text,var(--ink,#0f172a));border-right:1px solid var(--line,#e2e8f0);padding:16px 14px;display:flex;flex-direction:column;gap:2px;transform:translateX(-100%);transition:transform .2s ease;overflow-y:auto;box-sizing:border-box;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      .c-drawer.open{transform:translateX(0)}
      .c-drawer-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding:0 4px}
      .c-nav-grp{font-size:10.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--muted,var(--text-muted,#64748b));padding:12px 10px 4px;margin-top:4px;border-top:1px solid var(--line,#e2e8f0)}
      .c-drawer a{display:flex;flex-direction:column;padding:8px 10px;border-radius:10px;color:var(--text,var(--ink,#0f172a));font-weight:700;font-size:13.5px;text-decoration:none;line-height:1.25}
      .c-drawer a small{font-weight:500;font-size:11.5px;color:var(--muted,var(--text-muted,#64748b));margin-top:2px}
      .c-drawer a:hover{background:var(--surface-2,var(--surface-subtle,#f1f5f9));text-decoration:none}
      .c-drawer a[aria-current="page"]{background:rgba(37,99,235,.10);color:#2563eb}
    `;
    document.head.appendChild(st);

    const wrap = document.createElement("div");
    wrap.style.cssText = "display:inline-flex;align-items:center;min-width:0;flex-shrink:0;";
    const btn = document.createElement("button");
    btn.id = "menuBtn"; btn.type = "button"; btn.className = "c-menu-btn";
    btn.setAttribute("aria-label", "Open site menu"); btn.textContent = "☰";
    brand.parentElement.insertBefore(wrap, brand);
    wrap.appendChild(btn); wrap.appendChild(brand);

    const bg = document.createElement("div"); bg.className = "c-drawer-bg";
    const nav = document.createElement("nav"); nav.className = "c-drawer";
    nav.setAttribute("aria-label", "Site menu");
    const cur = location.pathname || "/";
    let html = `<div class="c-drawer-top"><span style="display:inline-flex;align-items:center;gap:9px;font-weight:800;font-size:16.5px;letter-spacing:-.025em;"><span style="width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#2563eb 0%,#1d4ed8 100%);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;box-shadow:0 2px 6px rgba(37,99,235,0.28);flex-shrink:0;" aria-hidden="true">C</span><span>Cipherati</span></span><button type="button" class="c-menu-btn" style="margin:0" aria-label="Close menu">✕</button></div>`;
    for (const g of GROUPS) {
      if (g.heading) html += `<div class="c-nav-grp">${g.heading}</div>`;
      for (const [href, label, sub] of g.items) {
        html += `<a href="${href}"${cur === href ? ' aria-current="page"' : ""}><span>${label}</span>${sub ? `<small>${sub}</small>` : ""}</a>`;
      }
    }
    nav.innerHTML = html;
    document.body.appendChild(bg); document.body.appendChild(nav);

    const closeBtn = nav.querySelector("button");
    const toggle = (open) => { nav.classList.toggle("open", open); bg.classList.toggle("open", open); };
    btn.addEventListener("click", () => toggle(true));
    bg.addEventListener("click", () => toggle(false));
    closeBtn.addEventListener("click", () => toggle(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
