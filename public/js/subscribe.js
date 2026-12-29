/* Cipherati Universal Newsletter Subscription & Earned Mobile-First Prompt (Zero Dependencies) */
(() => {
  if (window.__CIPHERATI_SUB_INIT__) return;
  window.__CIPHERATI_SUB_INIT__ = true;

  const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfKK1ZUBtuoCuACtKN6aLO_HJhF5jaHVegeRCyHwGLfM6R8bA/formResponse";
  const SUBS_KEY = "cipherati_subscribers";
  const TS_KEY = "cipherati_last_sub_ts";
  const PROMPT_KEY = "cipherati_sub_prompt_v1";
  const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;

  const readJson = (k, fallback) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v ?? fallback; } catch { return fallback; } };
  const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const isSubscribed = () => { const s = readJson(SUBS_KEY, []); return Array.isArray(s) && s.length > 0; };
  const getPromptState = () => readJson(PROMPT_KEY, { dismissedAt: 0, dismissCount: 0, sessionShown: false });
  const pagePath = () => String(location.pathname || "/").replace(/,/g, "");

  const pitchForPath = () => {
    const p = pagePath().toLowerCase();
    if (/scam|phone-safety|poster/.test(p)) return { title: "Get new India scam alerts every morning", sub: "1930 defense rules & breaking WhatsApp/UPI fraud patterns at 8:00 AM IST." };
    if (/cybersecurity/.test(p)) return { title: "60-second morning cyber briefing", sub: "Verified CERT-In, RBI & global breach summaries at 8:00 AM IST. No hype." };
    if (/tool|compare|skill|playbook|realit/.test(p)) return { title: "1 vetted AI tool + 1 real lesson daily", sub: "Open-source tools & production AI post-mortems at 8:00 AM IST. Zero fluff." };
    return { title: "The 60-second morning briefing", sub: "Cyber alerts, active India scams & vetted AI tools at 8:00 AM IST." };
  };

  function injectStyles() {
    if (document.getElementById("csub-styles")) return;
    const st = document.createElement("style");
    st.id = "csub-styles";
    st.textContent = `
      .csub-inline{margin:28px auto 18px;max-width:860px;padding:18px 20px;border-radius:16px;border:1px solid var(--line,#e2e8f0);background:var(--surface-subtle,#f8fafc);color:var(--text,#0f172a);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;box-sizing:border-box}
      .csub-inline *{box-sizing:border-box}
      .csub-copy{flex:1 1 250px;min-width:0}
      .csub-kicker{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#059669;margin-bottom:4px}
      .csub-copy h3{margin:0 0 4px;font-size:17px;font-weight:800;line-height:1.25;color:var(--text,#0f172a)}
      .csub-copy p{margin:0;font-size:13.5px;color:var(--text-secondary,#475569);line-height:1.45}
      .csub-form{flex:1 1 300px;min-width:0;display:flex;flex-direction:column;gap:7px}
      .csub-row{display:flex;gap:8px;flex-wrap:wrap}
      .csub-input{flex:1 1 190px;min-width:0;min-height:48px;padding:0 14px;border-radius:10px;border:1px solid var(--line-strong,#cbd5e1);background:var(--card,#fff);color:var(--text,#0f172a);font-size:16px;font-family:inherit}
      .csub-btn{min-height:48px;padding:0 18px;border:none;border-radius:10px;background:#047857;color:#fff;font-size:14.5px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:inherit}
      .csub-btn:hover{background:#065f46}
      .csub-btn[disabled]{opacity:.65;cursor:wait}
      .csub-note{font-size:11.5px;color:var(--text-muted,#64748b);line-height:1.4}
      .csub-msg{font-size:13px;font-weight:600;padding:8px 11px;border-radius:9px;display:none}
      .csub-msg.ok{display:block;background:#ecfdf5;color:#065f46;border:1px solid #6ee7b7}
      .csub-msg.err{display:block;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5}
      .csub-backdrop{position:fixed;inset:0;z-index:9998;background:rgba(15,23,42,.52);backdrop-filter:blur(3px);display:none;align-items:center;justify-content:center;padding:16px}
      .csub-backdrop.open{display:flex}
      .csub-modal{position:relative;width:100%;max-width:440px;max-height:86dvh;overflow-y:auto;background:var(--card,#fff);color:var(--text,#0f172a);border:1px solid var(--line,#e2e8f0);border-radius:20px;padding:24px 20px;box-shadow:0 24px 60px rgba(0,0,0,.28);box-sizing:border-box}
      .csub-close{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--text-muted,#64748b);font-size:22px;line-height:1;cursor:pointer}
      .csub-close:hover{background:var(--surface-subtle,#f1f5f9);color:var(--text,#0f172a)}
      .csub-modal h2{margin:4px 36px 8px 0;font-size:20px;font-weight:800;line-height:1.25}
      .csub-modal p{margin:0 0 14px;font-size:14px;color:var(--text-secondary,#475569);line-height:1.45}
      .csub-skip{width:100%;min-height:42px;margin-top:8px;border:none;background:transparent;color:var(--text-muted,#64748b);font-size:13.5px;font-weight:600;cursor:pointer;font-family:inherit}
      .csub-skip:hover{color:var(--text,#0f172a);text-decoration:underline}
      @media(max-width:640px){
        .csub-inline{padding:16px}
        .csub-row{flex-direction:column}
        .csub-input,.csub-btn{flex:0 0 auto;width:100%;height:48px}
        .csub-backdrop{align-items:flex-end;padding:0}
        .csub-modal{max-width:100%;border-radius:20px 20px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom))}
      }
      @media(prefers-reduced-motion:reduce){.csub-backdrop,.csub-modal{transition:none!important;animation:none!important}}
    `;
    document.head.appendChild(st);
  }

  function submitEmail(email, btn, msgEl, onDone) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean || clean.length > 254 || !EMAIL_RE.test(clean) || /^[=+\-@\t\r]/.test(clean)) {
      msgEl.className = "csub-msg err";
      msgEl.textContent = "Please enter a valid email address (e.g. name@example.com).";
      return;
    }
    const lastTs = Number(localStorage.getItem(TS_KEY) || "0");
    if (Date.now() - lastTs < 15000) {
      msgEl.className = "csub-msg ok";
      msgEl.textContent = "✓ Already submitted — thank you!";
      return;
    }
    if (btn) { btn.disabled = true; btn.dataset.orig = btn.textContent; btn.textContent = "Subscribing…"; }
    const consentText = `Explicit opt-in for Cipherati 60-Second Daily Morning Intelligence Briefing under DPDP Act 2023 [source: ${pagePath()}]`;
    const fd = new URLSearchParams();
    fd.append("emailAddress", clean);
    fd.append("entry.899492466", consentText);
    try { localStorage.setItem(TS_KEY, String(Date.now())); } catch {}
    const subs = readJson(SUBS_KEY, []);
    if (!subs.some(x => (typeof x === "object" ? x.email : x).toLowerCase() === clean)) {
      subs.push({ email: clean, timestamp: new Date().toISOString(), consent: consentText, source: "cipherati.com" + pagePath() });
      writeJson(SUBS_KEY, subs);
    }
    fetch(FORM_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: fd.toString() }).catch(() => {});
    if (btn) { btn.disabled = false; btn.textContent = "Subscribed ✓"; }
    msgEl.className = "csub-msg ok";
    msgEl.textContent = "✓ Subscribed! Tomorrow's briefing arrives at 8:00 AM IST.";
    if (onDone) onDone();
    renderInlineCards();
  }

  function buildFormEl(onDone) {
    const form = document.createElement("form");
    form.className = "csub-form";
    form.noValidate = true;
    form.innerHTML = `<div class="csub-row"><input type="email" inputmode="email" autocomplete="email" enterkeyhint="send" class="csub-input" placeholder="you@example.com" aria-label="Email address for daily briefing" required /><button type="submit" class="csub-btn">Subscribe Free →</button></div><div class="csub-msg" role="status" aria-live="polite"></div><div class="csub-note">Used only for the daily 8 AM IST briefing. Unsubscribe anytime.</div>`;
    const input = form.querySelector("input");
    const btn = form.querySelector("button");
    const msg = form.querySelector(".csub-msg");
    form.addEventListener("submit", (e) => { e.preventDefault(); submitEmail(input.value, btn, msg, onDone); });
    return { form, input };
  }

  function renderInlineCards() {
    const hasHomeCard = Boolean(document.getElementById("newsletter-signup-card"));
    const slots = document.querySelectorAll("[data-csub-slot]");
    if (hasHomeCard) {
      slots.forEach((slot) => { slot.remove(); });
      return;
    }
    const subbed = isSubscribed();
    const pitch = pitchForPath();
    slots.forEach((slot) => {
      slot.innerHTML = "";
      slot.className = "csub-inline";
      if (subbed) {
        slot.innerHTML = `<div class="csub-copy"><div class="csub-kicker">✓ Subscribed</div><p>You're on the 8:00 AM IST Cipherati Briefing. <a href="/newsletter/today.html" style="font-weight:700;text-decoration:underline;color:inherit;">Read today's issue →</a></p></div>`;
        return;
      }
      const copy = document.createElement("div");
      copy.className = "csub-copy";
      copy.innerHTML = `<div class="csub-kicker">📬 Free Morning Briefing</div><h3>${pitch.title}</h3><p>${pitch.sub}</p>`;
      const { form } = buildFormEl();
      slot.appendChild(copy);
      slot.appendChild(form);
    });
  }

  let backdrop = null;
  let lastFocus = null;
  function closeModal(countDismiss) {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    if (countDismiss) {
      const ps = getPromptState();
      writeJson(PROMPT_KEY, { dismissedAt: Date.now(), dismissCount: (ps.dismissCount || 0) + 1, sessionShown: true });
    }
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch {}
  }

  function openModal(manual = false) {
    if (!manual) {
      if (isSubscribed() || document.body.hasAttribute("data-no-sub-popup")) return;
      const ps = getPromptState();
      if (ps.sessionShown || (ps.dismissCount || 0) >= 2) return;
      if (ps.dismissedAt && Date.now() - ps.dismissedAt < SNOOZE_MS) return;
      if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (document.querySelector(".sos-overlay.open,.briefing-modal-overlay[style*='flex']")) return;
    }
    injectStyles();
    if (!backdrop) {
      const pitch = pitchForPath();
      backdrop = document.createElement("div");
      backdrop.className = "csub-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "Subscribe to Cipherati Morning Briefing");
      const modal = document.createElement("div");
      modal.className = "csub-modal";
      const x = document.createElement("button");
      x.type = "button"; x.className = "csub-close"; x.setAttribute("aria-label", "Close"); x.textContent = "×";
      x.addEventListener("click", () => closeModal(true));
      const kicker = document.createElement("div");
      kicker.className = "csub-kicker"; kicker.textContent = "📬 Free 8:00 AM IST Briefing";
      const h2 = document.createElement("h2"); h2.textContent = pitch.title;
      const p = document.createElement("p"); p.textContent = pitch.sub;
      const { form, input } = buildFormEl(() => setTimeout(() => closeModal(false), 1800));
      const skip = document.createElement("button");
      skip.type = "button"; skip.className = "csub-skip"; skip.textContent = "Not now";
      skip.addEventListener("click", () => closeModal(true));
      modal.append(x, kicker, h2, p, form, skip);
      backdrop.appendChild(modal);
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(true); });
      document.body.appendChild(backdrop);
      backdrop._input = input;
    }
    lastFocus = document.activeElement;
    const ps = getPromptState();
    writeJson(PROMPT_KEY, { ...ps, sessionShown: true });
    backdrop.classList.add("open");
    if (manual && backdrop._input) setTimeout(() => backdrop._input.focus(), 60);
  }

  window.openCipheratiSubscribe = () => openModal(true);

  function init() {
    injectStyles();
    renderInlineCards();
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open-subscribe],a[href='#subscribe'],a[href$='#subscribe']");
      if (!t) return;
      if (t.getAttribute("href") && !t.getAttribute("href").endsWith("#subscribe")) return;
      e.preventDefault();
      openModal(true);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop && backdrop.classList.contains("open")) closeModal(true); });
    if (location.hash === "#subscribe") setTimeout(() => openModal(true), 120);
    window.addEventListener("hashchange", () => { if (location.hash === "#subscribe") openModal(true); });

    // Earned-moment triggers (never on phone-safety or immediate load)
    if (document.body.hasAttribute("data-no-sub-popup") || isSubscribed()) return;
    let inlineVisible = false;
    const slotEls = document.querySelectorAll("[data-csub-slot]");
    if ("IntersectionObserver" in window && slotEls.length) {
      const io = new IntersectionObserver((entries) => {
        inlineVisible = entries.some(en => en.isIntersecting);
      }, { threshold: 0.2 });
      slotEls.forEach(el => io.observe(el));
    }
    const startMs = Date.now();
    let maxScrollPct = 0;
    let fired = false;
    const tryFire = () => {
      if (fired || inlineVisible || isSubscribed()) return;
      fired = true;
      openModal(false);
    };
    window.addEventListener("scroll", () => {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      maxScrollPct = Math.max(maxScrollPct, (window.scrollY / docH) * 100);
      if (maxScrollPct >= 55 && Date.now() - startMs >= 45000) tryFire();
    }, { passive: true });
    setTimeout(() => { if (maxScrollPct >= 55) tryFire(); }, 46000);
    document.addEventListener("mouseleave", (e) => {
      if (e.clientY <= 0 && Date.now() - startMs >= 25000 && window.innerWidth > 768) tryFire();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
