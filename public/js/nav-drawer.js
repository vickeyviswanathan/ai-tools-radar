/* Cipherati Shared Hamburger Slide-Out Menu (Zero Dependencies, Self-Injecting) */
(() => {
  if (window.__CIPHERATI_NAV_DRAWER__ || document.getElementById("app-sidebar") || document.getElementById("menuBtn")) return;
  window.__CIPHERATI_NAV_DRAWER__ = true;

  const LINKS = [
    ["/", "🏠 Home"],
    ["/ai-tools.html", "🧭 AI Tools"],
    ["/ai-realities.html", "⚡ AI Realities"],
    ["/ai-failures.html", "⚠️ AI Mistakes & Hacks"],
    ["/cybersecurity-news.html", "🛡️ Cyber News"],
    ["/scam-alerts.html", "🚨 Scam Alerts (1930)"],
    ["/cyber-self-defense.html", "🥋 Self-Defense (18m)"],
    ["/phone-safety.html", "🔒 Phone Safety"],
    ["/ai-agent-skills.html", "🧩 AI Agent Skills"],
    ["/poster.html", "🖨️ Printable 1930 Poster"]
  ];

  function init() {
    if (document.getElementById("menuBtn")) return;
    const brand = document.querySelector("header a.brand, header .brand, .topbar a.brand");
    if (!brand || !brand.parentElement) return;

    const st = document.createElement("style");
    st.textContent = `
      .c-menu-btn{width:34px;height:34px;border-radius:9px;border:1px solid var(--line,#e2e8f0);background:var(--surface-2,var(--surface-subtle,#f1f5f9));color:var(--text,var(--ink,#0f172a));font-size:17px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:8px}
      .c-menu-btn:hover{filter:brightness(.96)}
      .c-drawer-bg{position:fixed;inset:0;z-index:9990;background:rgba(15,23,42,.45);display:none}
      .c-drawer-bg.open{display:block}
      .c-drawer{position:fixed;top:0;left:0;bottom:0;z-index:9991;width:274px;max-width:82vw;background:var(--surface,var(--card,#fff));color:var(--text,var(--ink,#0f172a));border-right:1px solid var(--line,#e2e8f0);padding:16px 14px;display:flex;flex-direction:column;gap:4px;transform:translateX(-100%);transition:transform .2s ease;overflow-y:auto;box-sizing:border-box;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      .c-drawer.open{transform:translateX(0)}
      .c-drawer-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding:0 4px}
      .c-drawer a{padding:10px 12px;border-radius:10px;color:var(--text,var(--ink,#0f172a));font-weight:700;font-size:14px;text-decoration:none}
      .c-drawer a:hover{background:var(--surface-2,var(--surface-subtle,#f1f5f9));text-decoration:none}
      .c-drawer a[aria-current="page"]{background:rgba(37,99,235,.12);color:#2563eb}
    `;
    document.head.appendChild(st);

    const wrap = document.createElement("div");
    wrap.style.cssText = "display:inline-flex;align-items:center;min-width:0;flex-shrink:0;";
    const btn = document.createElement("button");
    btn.id = "menuBtn";
    btn.type = "button";
    btn.className = "c-menu-btn";
    btn.setAttribute("aria-label", "Open site menu");
    btn.textContent = "☰";
    brand.parentElement.insertBefore(wrap, brand);
    wrap.appendChild(btn);
    wrap.appendChild(brand);

    const bg = document.createElement("div");
    bg.className = "c-drawer-bg";
    const nav = document.createElement("nav");
    nav.className = "c-drawer";
    nav.setAttribute("aria-label", "Site menu");
    const cur = location.pathname || "/";
    nav.innerHTML = `<div class="c-drawer-top"><strong>Cipherati</strong><button type="button" class="c-menu-btn" style="margin:0" aria-label="Close menu">✕</button></div>`
      + LINKS.map(([href, label]) => `<a href="${href}"${cur === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
    document.body.appendChild(bg);
    document.body.appendChild(nav);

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
