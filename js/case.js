/* Case study pages: sticky section bar and highlighted key phrases (see css/case.css) */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.querySelector(".nav");
  const toc = document.getElementById("toc");

  const setNav = () => nav && root.style.setProperty("--navh", nav.offsetHeight + "px");
  setNav();
  addEventListener("resize", setNav);

  if (toc) {
    // a sliding underline under the current section, and keep that link in view when the bar scrolls
    const ind = document.createElement("li");
    ind.className = "toc-ind";
    ind.setAttribute("aria-hidden", "true");
    toc.appendChild(ind);
    let last = null, raf = 0;
    const place = (scroll) => {
      const a = toc.querySelector("a.on");
      if (!a) { ind.style.opacity = 0; return; }
      ind.style.opacity = 1;
      ind.style.width = a.offsetWidth + "px";
      ind.style.transform = `translateX(${a.offsetLeft}px)`;
      if (scroll && a !== last && toc.scrollWidth > toc.clientWidth) {
        toc.scrollTo({ left: a.offsetLeft - (toc.clientWidth - a.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      }
      last = a;
    };
    new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => place(true)); })
      .observe(toc, { subtree: true, attributes: true, attributeFilter: ["class"] });
    const fade = () => toc.classList.toggle("fade-r", toc.scrollLeft + toc.clientWidth < toc.scrollWidth - 4);
    toc.addEventListener("scroll", fade, { passive: true });
    addEventListener("resize", () => { fade(); place(false); });
    fade();
    place(false);
  }

  // key phrases: the highlighter stroke draws in once a phrase scrolls into view
  const hs = [...document.querySelectorAll("strong.hl")];
  if (!hs.length || reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("hl-on");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -18% 0px" });
  hs.forEach((h) => {
    const sibs = [...h.parentElement.querySelectorAll("strong.hl")];
    h.style.setProperty("--d", (0.1 + sibs.indexOf(h) * 0.18).toFixed(2) + "s");
    io.observe(h);
  });
})();

/* Shared helpers for case study visuals */
window.CASE = (() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // elbow connector between two boxes, relative to a container rect
  const elbow = (o, p, c, mode) => {
    const P = p.getBoundingClientRect(), C = c.getBoundingClientRect();
    const x1 = P.left - o.left, y1 = P.bottom - o.top, x2 = C.left - o.left, y2 = C.top - o.top;
    if (mode === "col") { const x = x1 + 14, y = y2 + C.height / 2; return `M${x},${y1}V${y - 6}Q${x},${y} ${x + 6},${y}H${x2}`; }
    const px = x1 + P.width / 2, cx = x2 + C.width / 2, m = y1 + (y2 - y1) / 2;
    if (Math.abs(px - cx) < 2) return `M${px},${y1}V${y2}`;
    const r = Math.min(6, Math.abs(px - cx) / 2), s = cx > px ? 1 : -1;
    return `M${px},${y1}V${m - r}Q${px},${m} ${px + s * r},${m}H${cx - s * r}Q${cx},${m} ${cx},${m + r}V${y2}`;
  };
  return { reduce, esc, elbow };
})();

/* Flowtree: <div class="ft"><script type="application/json">{t,n,c:[...],lay:"row"|"col",open,tint}</script></div> */
(() => {
  const { esc, elbow } = window.CASE;
  document.querySelectorAll(".ft").forEach((ft) => {
    const data = JSON.parse(ft.querySelector("script").textContent);
    const inner = document.createElement("div"); inner.className = "ft-in";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const links = [];
    const build = (n, depth, parentBox) => {
      const node = document.createElement("div");
      node.className = "ft-node" + (n.c && n.lay === "col" ? " col" : "");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ft-box" + (depth === 0 ? " root" : depth === 1 && n.c ? " l1" : "") + (n.tint ? " tint" : "");
      b.innerHTML = esc(n.t) + (n.n ? `<small>${esc(n.n)}</small>` : "");
      b._parent = parentBox;
      node.appendChild(b);
      if (n.c) {
        const fold = depth >= 2;
        const kids = document.createElement("div");
        kids.className = "ft-kids " + (n.lay || "row");
        n.c.forEach((k) => { const [kn, kb] = build(k, depth + 1, b); kids.appendChild(kn); links.push([b, kb, kids]); });
        node.appendChild(kids);
        if (!fold) return [node, b];
        b.setAttribute("aria-expanded", n.open !== false);
        b.dataset.n = n.c.length;
        kids.hidden = n.open === false;
        b.addEventListener("click", () => { const open = kids.hidden; kids.hidden = !open; b.setAttribute("aria-expanded", open); draw(); });
      }
      return [node, b];
    };
    inner.appendChild(build(data, 0, null)[0]);
    inner.appendChild(svg);
    ft.querySelector("script").remove();
    ft.appendChild(inner);
    const paths = new Map();
    const draw = () => {
      const o = inner.getBoundingClientRect();
      svg.innerHTML = ""; paths.clear();
      links.forEach(([p, c, kids]) => {
        if (!c.offsetParent || kids.hidden) return;
        const mode = getComputedStyle(kids).flexDirection === "column" ? "col" : "row";
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", elbow(o, p, c, mode));
        svg.appendChild(path); paths.set(c, path);
      });
    };
    const hot = (b, on) => { for (let x = b; x; x = x._parent) { x.classList.toggle("hot", on); const p = paths.get(x); if (p) p.classList.toggle("hot", on); } };
    inner.addEventListener("pointerover", (e) => { const b = e.target.closest(".ft-box"); if (b) hot(b, true); });
    inner.addEventListener("pointerout", (e) => { const b = e.target.closest(".ft-box"); if (b) hot(b, false); });
    inner.addEventListener("focusin", (e) => { const b = e.target.closest(".ft-box"); if (b) hot(b, true); });
    inner.addEventListener("focusout", (e) => { const b = e.target.closest(".ft-box"); if (b) hot(b, false); });
    new ResizeObserver(draw).observe(inner);
    document.fonts && document.fonts.ready.then(draw);
    draw();
  });
})();

/* Feature walkthrough: .fx > .fx-list > .fx-i[data-src,data-w,data-h,data-alt,data-pins]
   One screen at a time; numbered pins mark each feature; plays through on its own until touched. */
(() => {
  const { reduce, esc } = window.CASE;
  const DWELL = 2600, BARE = 4200;
  document.querySelectorAll(".fx").forEach((fx) => {
    const items = [...fx.querySelectorAll(".fx-i")];
    const stage = document.createElement("div"); stage.className = "fx-stage";
    stage.innerHTML = `<div class="fx-dev"><div class="fx-vp" tabindex="0" aria-label="Screen, scrollable"></div></div>`;
    fx.appendChild(stage);
    const vp = stage.querySelector(".fx-vp");
    const S = items.map((it, i) => {
      const h3 = it.querySelector("h3");
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "fx-h"; btn.innerHTML = h3.innerHTML + '<span class="fx-pr"><i></i></span>';
      h3.textContent = ""; h3.appendChild(btn);
      const body = document.createElement("div"); body.className = "fx-b";
      const wrap = document.createElement("div");
      [...it.childNodes].filter((n) => n !== h3).forEach((n) => wrap.appendChild(n));
      body.appendChild(wrap); it.appendChild(body);
      const id = `fx${Math.random().toString(36).slice(2, 7)}`;
      btn.setAttribute("aria-controls", id); body.id = id;
      const pins = JSON.parse(it.dataset.pins || "[]");
      const scr = document.createElement("div"); scr.className = "fx-scr";
      scr.innerHTML = `<img src="${it.dataset.src}" alt="${esc(it.dataset.alt || "")}" width="${it.dataset.w}" height="${it.dataset.h}" loading="lazy">` +
        pins.map((p, k) => `<button type="button" class="fx-pin" style="left:${p[0]}%;top:${p[1] * 100}%" aria-label="${esc(p[2])}">${k + 1}</button>`).join("");
      vp.appendChild(scr);
      let notes = [];
      if (pins.length) {
        const ol = document.createElement("ol"); ol.className = "fx-notes";
        ol.innerHTML = pins.map((p, k) => `<li><button type="button"><b>${k + 1}</b><span>${esc(p[2])}</span></button></li>`).join("");
        const ev = wrap.querySelector(".ev");
        ev ? wrap.insertBefore(ol, ev) : wrap.appendChild(ol);
        notes = [...ol.querySelectorAll("button")];
      }
      return { it, btn, scr, pins, pinEls: [...scr.querySelectorAll(".fx-pin")], notes, bar: btn.querySelector(".fx-pr i") };
    });
    let cur = -1, pin = -1, timer = 0, auto = !reduce, inView = false, t0 = 0, total = 0, raf = 0;
    const scrollTo = (y, smooth) => {
      const s = S[cur]; const img = s.scr.querySelector("img");
      const top = Math.max(0, y * img.offsetHeight - vp.clientHeight * 0.42);
      vp.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
    };
    const setPin = (k, smooth = true) => {
      const s = S[cur]; pin = k;
      s.pinEls.forEach((p, j) => p.classList.toggle("on", j === k));
      s.notes.forEach((n, j) => n.classList.toggle("on", j === k));
      if (k >= 0) scrollTo(s.pins[k][1], smooth);
    };
    const show = (i, smooth = true) => {
      if (i === cur) return;
      cur = i;
      S.forEach((s, j) => { const on = j === i; s.it.classList.toggle("on", on); s.btn.setAttribute("aria-expanded", on); s.scr.classList.toggle("on", on); s.bar.style.transform = "scaleX(0)"; });
      vp.scrollTop = 0;
      setPin(S[i].pins.length ? 0 : -1, false);
      if (S[i].pins.length) requestAnimationFrame(() => scrollTo(S[i].pins[0][1], smooth));
    };
    const stop = () => { auto = false; fx.classList.remove("auto"); clearTimeout(timer); cancelAnimationFrame(raf); S.forEach((s) => (s.bar.style.transform = "scaleX(0)")); };
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / total);
      S[cur].bar.style.transform = `scaleX(${p})`;
      if (p < 1 && auto) raf = requestAnimationFrame(tick);
    };
    const step = () => {
      if (!auto || !inView) return;
      const s = S[cur];
      if (pin < s.pins.length - 1) { setPin(pin + 1); timer = setTimeout(step, DWELL); return; }
      show((cur + 1) % S.length);
      run();
    };
    const run = () => {
      if (!auto || !inView) return;
      clearTimeout(timer); cancelAnimationFrame(raf);
      const s = S[cur]; total = s.pins.length ? s.pins.length * DWELL : BARE; t0 = performance.now();
      raf = requestAnimationFrame(tick);
      timer = setTimeout(step, s.pins.length ? DWELL : BARE);
    };
    S.forEach((s, i) => {
      s.btn.addEventListener("click", () => { stop(); show(i); });
      s.notes.forEach((n, k) => { n.addEventListener("click", () => { stop(); setPin(k); }); n.addEventListener("pointerenter", () => { if (!auto) setPin(k); }); });
      s.pinEls.forEach((p, k) => p.addEventListener("click", () => { stop(); setPin(k); }));
    });
    ["pointerdown", "wheel", "keydown", "touchstart"].forEach((ev) => fx.addEventListener(ev, () => auto && stop(), { passive: true }));
    if (auto) fx.classList.add("auto");
    show(0, false);
    new IntersectionObserver((es) => es.forEach((e) => {
      inView = e.isIntersecting;
      if (inView) run(); else { clearTimeout(timer); cancelAnimationFrame(raf); }
    }), { threshold: 0.45 }).observe(fx);
  });
})();
