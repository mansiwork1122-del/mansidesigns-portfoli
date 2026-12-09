// Shared behaviour: theme switch, nav state, reveal, band snapping. Home-only parts run when their element exists.
(function () {
  const S = window.SITE, ART = window.ART;
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const css = n => getComputedStyle(root).getPropertyValue(n).trim();
  const G = () => parseFloat(css("--g")) || 40;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const base = root.dataset.base || "";

  /* theme */
  const modeBtn = $("#mode");
  function setMode(m) {
    root.dataset.theme = m;
    if (modeBtn) modeBtn.setAttribute("aria-label", m === "dark" ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("mode", m); } catch (e) {}
  }
  setMode(root.dataset.theme || "light");
  if (modeBtn) modeBtn.addEventListener("click", () => setMode(root.dataset.theme === "dark" ? "light" : "dark"));

  /* nav shadow + active link */
  const nav = $(".nav");
  addEventListener("scroll", () => nav && nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
  const navLinks = [...document.querySelectorAll(".links a[href^='#']")];
  if (navLinks.length) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(a => { const t = $(a.getAttribute("href")); if (t) io.observe(t); });
  }

  /* work cards */
  const cards = $("#cards");
  if (cards) cards.innerHTML = S.projects.map((p, i) => `
    <a class="card rv" href="${base}work/${p.slug}.html">
      <div class="img">${p.image ? `<img src="${esc(base + p.image)}" alt="">` : ART(p.art, p.colour, i)}<span class="peek">Read case study</span></div>
      <h3>${esc(p.title)}</h3>
      <p class="label" style="margin-bottom:10px">${esc(p.short)}</p>
      <div class="meta">${p.tags.map(t => `<span class="pill">${esc(t)}</span>`).join("")}<span class="pill">${esc(p.year)}</span></div>
    </a>`).join("");

  /* tags: drag, then settle on the nearest grid cell */
  const tz = $("#tz");
  if (tz) S.tags.forEach(([t, c], i) => {
    const e = document.createElement("span");
    e.className = "tag"; e.textContent = t; e.style.background = `var(${c})`;
    e.style.transform = `rotate(${(i % 3 - 1) * 5}deg)`;
    tz.appendChild(e);
    e.addEventListener("pointerdown", ev => {
      e.setPointerCapture(ev.pointerId);
      const r = tz.getBoundingClientRect(), er = e.getBoundingClientRect(), ox = ev.clientX - er.left, oy = ev.clientY - er.top;
      e.style.transform = "rotate(0)"; e.style.zIndex = 5;
      const mv = m => { e.style.left = Math.max(0, Math.min(r.width - er.width, m.clientX - r.left - ox)) + "px"; e.style.top = Math.max(0, Math.min(r.height - er.height, m.clientY - r.top - oy)) + "px"; };
      const up = () => {
        const g = G();
        e.style.transition = "left .25s, top .25s, box-shadow .2s";
        e.style.left = Math.min(r.width - er.width, Math.round(e.offsetLeft / g) * g) + "px";
        e.style.top = Math.min(r.height - g, Math.round(e.offsetTop / g) * g) + 3 + "px";
        e.style.transform = `rotate(${(Math.random() * 8 - 4).toFixed(1)}deg)`; e.style.zIndex = "";
        e.removeEventListener("pointermove", mv); e.removeEventListener("pointerup", up);
        setTimeout(() => (e.style.transition = ""), 260);
      };
      e.addEventListener("pointermove", mv); e.addEventListener("pointerup", up);
    });
  });

  /* lay tags out in rows that fit the zone, snapped to cells */
  const layTags = () => {
    if (!tz) return;
    const g = G(), cols = Math.floor(tz.clientWidth / g);
    let x = 0, y = 1;
    tz.querySelectorAll(".tag").forEach(e => {
      const w = Math.ceil(e.offsetWidth / g) + 1;
      if (x + w - 1 > cols && x > 0) { x = 0; y += 2; }
      e.style.left = x * g + "px"; e.style.top = y * g + 3 + "px"; x += w;
    });
    tz.style.height = (y + 2) * g + "px";
  };
  if (tz) { layTags(); let tw = 0; new ResizeObserver(() => { if (tz.clientWidth !== tw) { tw = tz.clientWidth; layTags(); } }).observe(tz); if (document.fonts) document.fonts.ready.then(layTags); }

  /* beyond work: paper objects and their popups */
  const shelf = $("#shelf"), pop = $("#pop");
  if (shelf && pop) {
    shelf.innerHTML = S.journal.map((j, i) => `<button class="obj p${(i % 3) + 1}" style="--r:${j.rot}deg" data-id="${j.id}"><span><b>${esc(j.title)}</b><small>${esc(j.sub)}</small></span><span class="stamp">open</span></button>`).join("");
    const body = j => {
      if (j.type === "card") return `<table><thead><tr><th>Title</th><th>Author</th></tr></thead><tbody>${j.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>`;
      if (j.type === "passport") return `<div class="stamps">${j.stamps.map((s, i) => `<div style="--r:${(i % 3 - 1) * 5}deg">${esc(s)}</div>`).join("")}</div>`;
      if (j.type === "binder") return `<ul style="padding-left:18px;margin:0;line-height:2">${j.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
      if (j.type === "polaroid") return `<div class="stamps">${j.items.map((x, i) => `<figure style="margin:0;background:#fff;padding:6px 6px 10px;transform:rotate(${(i - 1) * 3}deg)"><div style="height:90px;overflow:hidden">${ART("arch", ["#ffd9bf", "#e7ebd6", "#cfe6ff"][i % 3], i)}</div><figcaption style="font-size:11px;margin-top:6px">${esc(x)}</figcaption></figure>`).join("")}</div>`;
      return "";
    };
    let last;
    const close = () => { pop.classList.remove("on"); last && last.focus(); };
    shelf.addEventListener("click", e => {
      const b = e.target.closest(".obj"); if (!b) return;
      const j = S.journal.find(x => x.id === b.dataset.id); last = b;
      pop.innerHTML = `<div class="sheet ${j.type}" role="document"><span class="tape"></span><button class="x" aria-label="Close">×</button><h4 id="ph">${esc(j.title)}</h4><span class="sub">${esc(j.sub)}</span>${body(j)}</div>`;
      pop.classList.add("on"); pop.querySelector(".x").focus();
    });
    pop.addEventListener("click", e => { if (e.target === pop || e.target.closest(".x")) close(); });
    addEventListener("keydown", e => { if (e.key === "Escape" && pop.classList.contains("on")) close(); });
  }

  /* contact: copy email */
  const mail = $("#mail");
  if (mail) {
    mail.querySelector(".addr").textContent = S.email;
    mail.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(S.email); mail.querySelector(".copied").textContent = "copied"; }
      catch (e) { mail.querySelector(".copied").textContent = "select and copy: " + S.email; }
      mail.classList.add("done"); setTimeout(() => mail.classList.remove("done"), 2200);
    });
  }
  const els = $("#elsewhere");
  if (els) els.innerHTML = S.links.map(([n, u]) => `<li><a href="${esc(u.startsWith("http") ? u : base + u)}">${esc(n)} ↗</a></li>`).join("");

  /* connect the dots */
  const cv = $("#dots");
  if (cv) {
    const cx = cv.getContext("2d"), sn = $("#snip");
    let W = 0, H = 0, pts = [], m = { x: -999, y: -999 }, hot = null;
    const snipData = d => {
      const p = d.project && S.projects.find(x => x.slug === d.project);
      return { k: d.kind, w: d.word, t: d.text, art: p ? (p.image ? `<img src="${esc(base + p.image)}" alt="">` : ART(p.art, p.colour, 1)) : (d.image ? `<img src="${esc(base + d.image)}" alt="">` : ART(d.art, d.colour, 3)), href: p ? `${base}work/${p.slug}.html` : null };
    };
    const seed = () => {
      const d = devicePixelRatio || 1, r = cv.getBoundingClientRect(), g = G();
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
      const cols = Math.floor(W / g), rows = Math.floor(H / g), used = new Set(), n = W < 600 ? 14 : 28;
      const top = Math.ceil(rows * (W < 600 ? 0.68 : 0.56));
      pts = [];
      for (let i = 0; i < n; i++) {
        let c, rr, k, t = 0;
        do { c = 1 + Math.floor(Math.random() * Math.max(1, cols - 2)); rr = top + Math.floor(Math.random() * Math.max(1, rows - top - 1)); k = c + "," + rr; t++; } while (used.has(k) && t < 60);
        used.add(k);
        pts.push({ x: c * g, y: rr * g, bx: c * g, by: rr * g, s: i < S.dots.length ? snipData(S.dots[i]) : null, ph: Math.random() * 6 });
      }
    };
    const show = p => {
      if (!p) { sn.classList.remove("on"); return; }
      sn.innerHTML = `<div class="th">${p.s.art}</div><span class="k">${esc(p.s.k)} · ${esc(p.s.w)}</span><b>${esc(p.s.t)}</b>`;
      const sw = sn.offsetWidth, sh = sn.offsetHeight;
      let x = p.bx + 16, y = p.by - sh - 16;
      if (x + sw > W - 8) x = p.bx - sw - 16; if (x < 8) x = 8; if (y < 8) y = p.by + 16;
      sn.style.left = x + "px"; sn.style.top = y + "px"; sn.classList.add("on");
    };
    const draw = t => {
      cx.clearRect(0, 0, W, H);
      const ink = css("--ink"), olive = css("--olive"), lime = css("--lime");
      for (const p of pts) if (!reduce && p !== hot) { p.x = p.bx + Math.sin(t / 1400 + p.ph) * 3; p.y = p.by + Math.cos(t / 1600 + p.ph) * 3; }
      cx.lineWidth = 1; cx.strokeStyle = ink;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], da = Math.hypot(a.x - m.x, a.y - m.y), db = Math.hypot(b.x - m.x, b.y - m.y), d = Math.hypot(a.x - b.x, a.y - b.y);
        if (da < 180 && db < 180 && d < 200) { cx.globalAlpha = 0.5 * (1 - d / 200); cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      for (const p of pts) {
        const d = Math.hypot(p.x - m.x, p.y - m.y), near = d < 180, on = p === hot;
        if (near && !on) { cx.globalAlpha = 0.25; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(m.x, m.y); cx.stroke(); }
        cx.globalAlpha = 1;
        if (on) { cx.fillStyle = lime; cx.beginPath(); cx.arc(p.x, p.y, 10, 0, 7); cx.fill(); }
        cx.fillStyle = p.s ? ink : olive; cx.beginPath(); cx.arc(p.x, p.y, on ? 4.5 : p.s ? (near ? 4.5 : 3.5) : 2.5, 0, 7); cx.fill();
        if (p.s && (near || on)) { cx.font = '13px "IBM Plex Mono", monospace'; cx.fillStyle = ink; cx.fillText(p.s.w, p.x + 10, p.y - 8); }
      }
      cx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };
    const pick = () => {
      let best = null, bd = 22;
      for (const p of pts) { if (!p.s) continue; const d = Math.hypot(p.bx - m.x, p.by - m.y); if (d < bd) { bd = d; best = p; } }
      if (best !== hot) { hot = best; show(hot); cv.style.cursor = hot && hot.s.href ? "pointer" : "default"; }
    };
    const at = e => { const r = cv.getBoundingClientRect(); m = { x: e.clientX - r.left, y: e.clientY - r.top }; pick(); };
    cv.addEventListener("pointermove", at);
    cv.addEventListener("pointerdown", at);
    cv.addEventListener("click", () => { if (hot && hot.s.href) location.href = hot.s.href; });
    cv.addEventListener("pointerleave", () => { m = { x: -999, y: -999 }; hot = null; show(null); });
    new ResizeObserver(() => { seed(); hot = null; show(null); }).observe(cv);
    seed(); requestAnimationFrame(draw);
  }


  /* case study: reading progress + side index */
  const bar = $(".progress");
  if (bar) {
    const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener("scroll", upd, { passive: true }); upd();
  }
  const toc = [...document.querySelectorAll(".toc a")];
  if (toc.length) {
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) toc.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-30% 0px -60% 0px" });
    toc.forEach(a => { const t = $(a.getAttribute("href")); if (t) io2.observe(t); });
  }

  /* reveal */
  const rvs = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) rvs.forEach(e => e.classList.add("in"));
  else { const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" }); rvs.forEach(e => ro.observe(e)); }

  /* keep each band a whole number of cells tall so the next starts on a grid line */
  const bands = [...document.querySelectorAll(".band")];
  const snap = () => { const g = G(); bands.forEach(b => { b.style.minHeight = ""; b.style.minHeight = Math.ceil(b.offsetHeight / g) * g + "px"; }); };
  let lastW = 0;
  new ResizeObserver(() => { if (innerWidth !== lastW) { lastW = innerWidth; requestAnimationFrame(snap); } }).observe(document.body);
  if (document.fonts) document.fonts.ready.then(snap);
})();
