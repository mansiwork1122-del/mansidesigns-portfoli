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
      <p class="label">${esc(p.short)}</p>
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

  /* beyond work: postcards that turn over, with Mansi's stamp on both sides */
  const pcs = $("#postcards"), pop = $("#pop");
  if (pcs && pop) {
    const im = (src, alt = "") => `<img src="${esc(base + src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
    const steam = `<svg class="steam" viewBox="0 0 60 70" aria-hidden="true"><path d="M18 66c-8-10 8-16 0-28s6-18 2-30"/><path d="M38 66c-8-10 8-16 0-28s6-18 2-30"/></svg>`;
    const backList = c => c.photos
      ? `<div class="thumbs">${c.photos.map((ph, i) => `<button type="button" data-ph="${i}" aria-label="Open photo: ${esc(ph[1])}">${im(ph[0])}</button>`).join("")}</div>`
      : `<ol>${c.items.map(([t, by]) => `<li>${esc(t)}${by ? ` <span>· ${esc(by)}</span>` : ""}</li>`).join("")}</ol>`;
    const waves = `<svg class="waves" viewBox="0 0 70 36" preserveAspectRatio="none" aria-hidden="true">${[4, 13, 22, 31].map(y => `<path d="M0 ${y}q4.4-4 8.75 0t8.75 0 8.75 0 8.75 0 8.75 0 8.75 0 8.75 0 8.75 0"/>`).join("")}</svg>`;
    pcs.innerHTML = S.postcards.map(c => `
      <div class="pc ${c.id} rv" style="--r:${c.rot}deg" data-id="${c.id}">
        <div class="pc-in">
          <div class="face front" style="--pcbg:${c.bg}"><div class="sheet">
            <div class="cap"><small>${esc(c.greet)}</small><b>${esc(c.title)}</b></div>
            <div class="pmark" aria-hidden="true">${waves}<span class="inkstamp"></span></div>
            <div class="pic">${c.front.map(f => im(f)).join("")}${c.id === "mundane" ? steam : ""}</div>
          </div></div>
          <div class="face pback" style="--pcbg:${c.bg}" aria-hidden="true"><div class="sheet">
            <div class="msg"><h4>${esc(c.heading)}</h4>${backList(c)}</div>
            <span class="rule"></span>
            <div class="addr"><span class="postage">${im(c.postage)}</span>${waves}<span class="postmark"></span><i>To you,</i><i>from Mansi</i></div>
          </div></div>
        </div>
        <button class="turn" type="button" aria-label="Turn over: ${esc(c.title)}">turn over ↻</button>
      </div>`).join("");
    const flip = card => {
      const on = card.classList.toggle("flip");
      card.querySelector(".pback").setAttribute("aria-hidden", !on);
      card.querySelector(".front").setAttribute("aria-hidden", on);
      card.querySelectorAll(".thumbs button").forEach(b => (b.tabIndex = on ? 0 : -1));
    };
    pcs.querySelectorAll(".thumbs button").forEach(b => (b.tabIndex = -1));
    let last;
    const close = () => { pop.classList.remove("on"); last && last.focus(); };
    pcs.addEventListener("click", e => {
      const card = e.target.closest(".pc"); if (!card) return;
      const th = e.target.closest(".thumbs button");
      if (th && card.classList.contains("flip")) {
        const c = S.postcards.find(x => x.id === card.dataset.id), ph = c.photos[+th.dataset.ph]; last = th;
        pop.innerHTML = `<figure class="lightbox" role="document">${im(ph[0], ph[1])}<p>${esc(ph[1])}</p><button class="x" aria-label="Close">×</button></figure>`;
        pop.classList.add("on"); pop.querySelector(".x").focus(); return;
      }
      flip(card);
    });
    pop.addEventListener("click", e => { if (e.target === pop || e.target.closest(".x")) close(); });
    addEventListener("keydown", e => { if (e.key === "Escape" && pop.classList.contains("on")) close(); });
  }

  /* contact: write-to-me popup, opened by the nav mail icon and the email in Contact */
  const dlg = $("#write");
  if (dlg && dlg.showModal) {
    const form = $("#letter"), status = dlg.querySelector(".status"), send = dlg.querySelector(".send"), app = dlg.querySelector(".app");
    const KEY = "letter-draft";
    let opener = null;
    dlg.querySelector(".addr").textContent = S.email;
    const mailto = () => {
      const f = form.elements, body = f.message.value + (f.name.value ? `\n\n${f.name.value}` : "");
      return `mailto:${S.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
    };
    try { const d = JSON.parse(sessionStorage.getItem(KEY) || "{}"); for (const k in d) if (form.elements[k]) form.elements[k].value = d[k]; } catch (e) {}
    form.addEventListener("input", e => {
      e.target.closest("label")?.classList.remove("bad");
      try { sessionStorage.setItem(KEY, JSON.stringify({ name: form.elements.name.value, email: form.elements.email.value, message: form.elements.message.value })); } catch (e) {}
    });
    const open = e => {
      e && e.preventDefault();
      opener = document.activeElement;
      dlg.classList.remove("is-sent", "away"); status.textContent = ""; status.className = "status";
      dlg.showModal();
      const first = [...form.querySelectorAll("input:not(.hp),textarea")].find(f => !f.value) || form.elements.message;
      first.focus();
    };
    const close = () => dlg.open && dlg.close();
    dlg.addEventListener("close", () => opener && opener.focus && opener.focus());
    document.querySelectorAll('.say,#mail').forEach(b => b.addEventListener("click", open));
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".x,.done")) close(); });
    app.addEventListener("click", () => { app.href = mailto(); });
    dlg.querySelector(".copy").addEventListener("click", async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(S.email); b.textContent = "copied"; } catch (err) { b.textContent = "select it to copy"; }
      setTimeout(() => (b.textContent = "copy"), 2000);
    });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const f = form.elements;
      const bad = [f.name, f.email, f.message].filter(x => !x.value.trim() || !x.checkValidity());
      [f.name, f.email, f.message].forEach(x => x.closest("label").classList.toggle("bad", bad.includes(x)));
      if (bad.length) {
        status.className = "status err";
        status.textContent = bad[0] === f.email && f.email.value ? "That email doesn't look right." : "Fill in all three so I can write back.";
        bad[0].focus(); return;
      }
      if (f._honey.value) return;
      send.disabled = true; dlg.classList.add("busy"); status.className = "status"; status.textContent = "Sending…";
      try {
        const r = await fetch(S.formEndpoint, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim(),
            _subject: `Portfolio message from ${f.name.value.trim()}`, _replyto: f.email.value.trim(), _template: "box", _captcha: "false" })
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
        form.reset(); try { sessionStorage.removeItem(KEY); } catch (err) {}
        dlg.classList.add("away");
        setTimeout(() => { dlg.classList.add("is-sent"); dlg.querySelector(".done").focus(); }, reduce ? 0 : 520);
        status.textContent = "";
      } catch (err) {
        status.className = "status err";
        status.innerHTML = `That didn't go through. Your message is still here, so try again, or <a href="${esc(mailto())}">send it from your mail app</a>.`;
      } finally { send.disabled = false; dlg.classList.remove("busy"); }
    });
  }
  const els = $("#elsewhere");
  if (els) els.innerHTML = S.links.map(([n, u]) => `<li><a href="${esc(u.startsWith("http") ? u : base + u)}">${esc(n)} ↗</a></li>`).join("");

  /* connect the dots */
  const cv = $("#dots");
  if (cv) {
    const cx = cv.getContext("2d"), orb = $("#orb"), orbl = $("#orbl");
    let W = 0, H = 0, pts = [], m = { x: -999, y: -999 }, hot = null;
    const snipData = d => {
      const p = d.project && S.projects.find(x => x.slug === d.project);
      return { k: d.kind, w: d.word, t: d.text, art: p ? (p.image ? `<img src="${esc(base + p.image)}" alt="">` : ART(p.art, p.colour, 1)) : (d.image ? `<img src="${esc(base + d.image)}" alt="">` : ART(d.art, d.colour, 3)), href: p ? `${base}work/${p.slug}.html` : null };
    };
    const seed = () => {
      const d = devicePixelRatio || 1, r = cv.getBoundingClientRect(), g = G();
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
      const cols = Math.floor(W / g), rows = Math.floor(H / g), used = new Set(), n = W < 600 ? 14 : 28;
      const top = Math.ceil(rows * (W < 600 ? 0.6 : 0.62));
      pts = [];
      for (let i = 0; i < n; i++) {
        let c, rr, k, t = 0;
        do { c = 1 + Math.floor(Math.random() * Math.max(1, cols - 2)); rr = top + Math.floor(Math.random() * Math.max(1, rows - top - 1)); k = c + "," + rr; t++; } while (used.has(k) && t < 60);
        used.add(k);
        pts.push({ x: c * g, y: rr * g, bx: c * g, by: rr * g, s: i < S.dots.length ? snipData(S.dots[i]) : null, ph: Math.random() * 6 });
      }
    };
    // the preview grows out of the dot as a circle; it stays inside the hero, and the label sits beside it
    const show = p => {
      if (!p) { orb.classList.remove("on"); orbl.classList.remove("on"); return; }
      const D = orb.offsetWidth, R = D / 2;
      const cxp = Math.max(R + 8, Math.min(W - R - 8, p.bx)), cyp = Math.max(R + 8, Math.min(H - R - 8, p.by));
      orb.classList.remove("on");
      orb.style.transition = "none";
      orb.innerHTML = p.s.art;
      orb.style.left = cxp - R + "px"; orb.style.top = cyp - R + "px";
      orb.style.transformOrigin = `${p.bx - (cxp - R)}px ${p.by - (cyp - R)}px`;
      void orb.offsetWidth; orb.style.transition = ""; orb.classList.add("on");
      orbl.innerHTML = `<span>${esc(p.s.k)}</span>${esc(p.s.t)}`;
      const lw = orbl.offsetWidth;
      let lx = cxp + R + 12, ly = cyp - 14;
      if (lx + lw > W - 8) lx = cxp - R - 12 - lw;
      if (lx < 8) { lx = Math.max(8, cxp - lw / 2); ly = cyp + R + 10 > H - 36 ? cyp - R - 38 : cyp + R + 10; }
      orbl.style.left = lx + "px"; orbl.style.top = ly + "px"; orbl.classList.add("on");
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

  /* grid: content width in whole cells, so left and right margins match (within one cell) */
  const setCols = () => {
    const g = G(), W = document.documentElement.clientWidth, side = innerWidth <= 600 ? 1 : 2;
    const cols = Math.floor((W - side * 2 * g) / g);
    const two = cols >= 21;
    // two equal cards; an even count of cells gets a two-cell gutter so both margins stay equal
    const gap = two && cols % 2 === 0 ? 2 : 1;
    const cw = two ? (cols - gap) / 2 : Math.min(cols, 16);
    root.style.setProperty("--cgap", gap);
    root.style.setProperty("--cn", two ? 2 : 1);
    root.style.setProperty("--cw", cw);
    root.style.setProperty("--ch", Math.max(6, Math.round(cw * 0.6)));
  };

  /* baselines: push each text block down so its first baseline rests on a horizontal grid line.
     Line-heights are multiples of half a cell, so the lines after it stay in step. */
  const TEXT = "h1,h2,h3,.hero p,.bio p,.timeline li,.card h3,.card p,.head .label,.contact p,.mail,.cs-head .lede,.cs-meta li,.cs-sec .k,.cs-sec p,.insight b,.insight p,.next .label,.next h2,.back";
  const texts = [...document.querySelectorAll(TEXT)].filter(e => !e.closest(".tagzone,.postcards,.pop,.write,.orb,.orb-label,.nav,.toc,.portrait"));
  const bands = [...document.querySelectorAll(".band")];
  // blocks whose top edge should sit on a grid line: containers take padding, framed boxes take margin
  const blocks = [...document.querySelectorAll(".about,.cards,.postcards,.insights,.elsewhere,.cs-body,.cs-meta,.tagzone,.fig,.cs-hero")];
  blocks.forEach(e => { e.dataset.box = 1; e.dataset.prop = e.matches(".fig,.cs-hero") ? "marginTop" : "paddingTop"; e.dataset.pt = parseFloat(getComputedStyle(e)[e.dataset.prop]) || 0; });
  texts.forEach(e => { e.dataset.prop = "paddingTop"; e.dataset.pt = parseFloat(getComputedStyle(e).paddingTop) || 0; });
  const pageY = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  const baselineOf = e => {
    const probe = document.createElement("span");
    probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    e.insertBefore(probe, e.firstChild);
    const y = pageY(probe); probe.remove(); return y;
  };
  const snap = () => {
    setCols();
    const g = G(), unit = g;
    bands.forEach(b => (b.style.minHeight = ""));
    [...texts, ...blocks].forEach(e => (e.style[e.dataset.prop] = e.dataset.pt + "px"));
    const all = [...texts, ...blocks, ...bands].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    // a band is finished after its own text, so handle bands after their descendants
    const order = [];
    all.forEach(e => { if (bands.includes(e)) return; order.push(e); });
    let bi = 0;
    const flushBands = upto => { while (bi < bands.length && (!upto || !bands[bi].contains(upto) && (bands[bi].compareDocumentPosition(upto) & Node.DOCUMENT_POSITION_FOLLOWING))) { const b = bands[bi++]; b.style.minHeight = Math.ceil(b.offsetHeight / g) * g + "px"; } };
    order.forEach(e => {
      flushBands(e);
      if (!e.offsetParent) return;
      const b = e.dataset.box ? pageY(e) + (e.dataset.prop === "paddingTop" ? +e.dataset.pt : 0) : baselineOf(e);
      const d = Math.ceil(Math.round(b) / unit) * unit - Math.round(b);
      if (d > 0.5) e.style[e.dataset.prop] = +e.dataset.pt + d + "px";
    });
    flushBands(null);
  };
  let lastW = 0;
  new ResizeObserver(() => { if (innerWidth !== lastW) { lastW = innerWidth; snap(); } }).observe(document.body);
  if (document.fonts) document.fonts.ready.then(snap);
})();
