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

  /* beyond work: a bookshelf. Hover lifts a spine; click pulls it out and it turns face-out in the middle of the shelf. */
  const lib = $("#library");
  if (lib && S.books) {
    const B = S.books, half = Math.ceil(B.length / 2);
    const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
    const spine = b => `<button type="button" class="bk t-${b.type}${b.split ? " split" : ""}${b.band ? " band" : ""}" data-id="${b.id}"
        style="--bg:${b.bg};--fg:${b.fg};--h:${b.h}px;--w:${b.w}px${b.split ? `;--split:${b.split}` : ""}${b.band ? `;--band:${b.band}` : ""}"
        aria-label="${esc(b.title)} by ${esc(b.by)}" aria-pressed="false">
        <span class="sp"><span class="bt">${esc(b.short || b.title)}</span><span class="ba">${esc(b.by)}</span></span></button>`;
    lib.innerHTML = `
      <div class="shelf"><div class="track"><div class="row">
        ${B.slice(0, half).map(spine).join("")}
        <div class="face-out" aria-hidden="true"><div class="fo-in"><img alt="" decoding="async"></div></div>
        ${B.slice(half).map(spine).join("")}
      </div><div class="plank" aria-hidden="true"><i></i><i></i></div></div></div>
      <div class="now"><div class="cap"><div aria-live="polite"><span class="label">off the shelf</span><h3></h3><p></p></div>
        <img class="exlibris" src="${base}assets/beyond/stamp.png" alt="Stamp: This belongs to, Mansi" width="120" height="120"></div></div>`;
    const fo = lib.querySelector(".face-out"), foIn = fo.querySelector(".fo-in"), img = fo.querySelector("img");
    const stamp = lib.querySelector(".exlibris"), now = lib.querySelector(".now"), spines = [...lib.querySelectorAll(".bk")];
    const prev = spines[half - 1]; if (prev) prev.classList.add("lean");
    let cur = null, busy = 0;
    const paint = b => {
      img.src = base + "assets/beyond/books/" + b.id + ".webp";
      now.querySelector("h3").textContent = b.title;
      now.querySelector("p").innerHTML = `${esc(b.by)} <span class="st" aria-label="rated ${b.stars} out of 5">${stars(b.stars)}</span> <span class="fin">${esc(b.status || "finished")}</span>`;
    };
    const pick = (id, first) => {
      if (id === cur) return;
      const b = B.find(x => x.id === id); if (!b) return;
      spines.forEach(s => { const on = s.dataset.id === id; s.classList.toggle("out", on); s.setAttribute("aria-pressed", on); });
      cur = id;
      if (first || reduce) { paint(b); return; }
      clearTimeout(busy);
      foIn.classList.add("turn");
      stamp.classList.remove("thunk"); void stamp.offsetWidth; setTimeout(() => stamp.classList.add("thunk"), 420);
      busy = setTimeout(() => { paint(b); foIn.classList.remove("turn"); foIn.classList.add("back"); requestAnimationFrame(() => requestAnimationFrame(() => foIn.classList.remove("back"))); }, 260);
      const sh2 = lib.querySelector(".shelf"); if (sh2.scrollWidth > sh2.clientWidth) sh2.scrollTo({ left: fo.offsetLeft + fo.offsetWidth / 2 - sh2.clientWidth / 2, behavior: "smooth" });
    };
    lib.addEventListener("click", e => { const s = e.target.closest(".bk"); if (s) pick(s.dataset.id); });
    lib.addEventListener("keydown", e => {
      const i = spines.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? spines.length - 1 : -2;
      if (j === -2) return; e.preventDefault(); spines[Math.max(0, Math.min(spines.length - 1, j))].focus();
    });
    // face-out cover tilts a little toward the pointer
    if (!reduce) {
      fo.addEventListener("pointermove", e => { const r = fo.getBoundingClientRect(); fo.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 14 + "deg"); fo.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 10 + "deg"); });
      fo.addEventListener("pointerleave", () => { fo.style.setProperty("--ry", "0deg"); fo.style.setProperty("--rx", "0deg"); });
    }
    pick(S.face || B[0].id, true);
    // on narrow screens the shelf scrolls sideways: start with the face-out book in view
    const sh = lib.querySelector(".shelf");
    const centre = () => { if (sh.scrollWidth > sh.clientWidth) sh.scrollLeft = fo.offsetLeft + fo.offsetWidth / 2 - sh.clientWidth / 2; };
    centre(); if (document.fonts) document.fonts.ready.then(centre);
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
    root.style.setProperty("--ch", Math.max(5, Math.round(cw * 0.5)));
  };

  /* baselines: push each text block down so its first baseline rests on a horizontal grid line.
     Line-heights are multiples of half a cell, so the lines after it stay in step. */
  const TEXT = "h1,h2,h3,.hero p,.bio p,.timeline li,.card h3,.card p,.head .label,.contact p,.mail,.cs-head .lede,.cs-meta li,.cs-sec .k,.cs-sec p,.insight b,.insight p,.next .label,.next h2,.back";
  const texts = [...document.querySelectorAll(TEXT)].filter(e => !e.closest(".tagzone,.library,.orb,.orb-label,.nav,.toc,.portrait"));
  const bands = [...document.querySelectorAll(".band")];
  // blocks whose top edge should sit on a grid line: containers take padding, framed boxes take margin
  const blocks = [...document.querySelectorAll(".about,.cards,.library,.insights,.elsewhere,.cs-body,.cs-meta,.tagzone,.fig,.cs-hero")];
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
