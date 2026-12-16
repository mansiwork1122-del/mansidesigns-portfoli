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
   One screen at a time. Each feature gets a short label with an arrow pointing at it:
   beside the device when there is room, on the screen itself when there isn't.
   Plays through on its own until touched. */
(() => {
  const { reduce, esc } = window.CASE;
  const NS = "http://www.w3.org/2000/svg";
  const DWELL = 2600, BARE = 4200;
  let mk = 0;
  document.querySelectorAll(".fx").forEach((fx) => {
    const items = [...fx.querySelectorAll(".fx-i")];
    const stage = document.createElement("div"); stage.className = "fx-stage";
    stage.innerHTML = `<div class="fx-dev"><div class="fx-vp" tabindex="0" aria-label="Screen, scrollable"></div></div><div class="fx-ann" aria-hidden="true"><svg></svg></div>`;
    fx.appendChild(stage);
    const vp = stage.querySelector(".fx-vp"), ann = stage.querySelector(".fx-ann"), svg = ann.querySelector("svg");
    const id = "fxa" + mk++;
    svg.innerHTML = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z"/></marker></defs><g></g>`;
    const g = svg.querySelector("g");
    const S = items.map((it) => {
      const h3 = it.querySelector("h3");
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "fx-h"; btn.innerHTML = h3.innerHTML + '<span class="fx-pr"><i></i></span>';
      h3.textContent = ""; h3.appendChild(btn);
      const body = document.createElement("div"); body.className = "fx-b";
      const wrap = document.createElement("div");
      [...it.childNodes].filter((n) => n !== h3).forEach((n) => wrap.appendChild(n));
      body.appendChild(wrap); it.appendChild(body);
      const pins = JSON.parse(it.dataset.pins || "[]");
      const scr = document.createElement("div"); scr.className = "fx-scr";
      scr.innerHTML = `<img src="${it.dataset.src}" alt="${esc(it.dataset.alt || "")}" width="${it.dataset.w}" height="${it.dataset.h}" loading="lazy">` +
        pins.map((p) => `<i class="fx-pt" style="left:${p[0]}%;top:${p[1] * 100}%"></i>`).join("");
      vp.appendChild(scr);
      const labels = pins.map((p) => { const l = document.createElement("button"); l.type = "button"; l.className = "fx-lab"; l.textContent = p[2]; l.tabIndex = -1; ann.appendChild(l); return l; });
      // the labels are drawn for sighted readers; give screen readers the same list in the text
      if (pins.length) { const ul = document.createElement("ul"); ul.className = "fx-sr"; ul.innerHTML = pins.map((p) => `<li>${esc(p[2])}</li>`).join(""); wrap.appendChild(ul); }
      return { it, btn, scr, pins, pts: [...scr.querySelectorAll(".fx-pt")], labels, bar: btn.querySelector(".fx-pr i") };
    });
    let cur = -1, pin = -1, timer = 0, auto = !reduce, inView = false, t0 = 0, total = 0, raf = 0, lr = 0;

    // place labels and draw arrows
    const layout = () => {
      cancelAnimationFrame(lr);
      lr = requestAnimationFrame(() => {
        const s = S[cur]; if (!s) return;
        S.forEach((o) => o !== s && o.labels.forEach((l) => l.classList.remove("show", "on")));
        const A = ann.getBoundingClientRect(), V = vp.getBoundingClientRect();
        const side = fx.classList.contains("side");
        const pts = s.pts.map((p, k) => { const r = p.getBoundingClientRect(); return { k, x: r.left + r.width / 2 - A.left, y: r.top + r.height / 2 - A.top, vis: r.top >= V.top - 2 && r.bottom <= V.bottom + 2 }; });
        const vis = pts.filter((p) => p.vis);
        s.labels.forEach((l, k) => l.classList.toggle("show", pts[k].vis));
        let paths = "";
        if (side) {
          // stack labels in the gutter to the right of the device, in the order of their targets
          const gx = V.right - A.left + 28; let floor = 0;
          vis.sort((a, b) => a.y - b.y).forEach((p) => {
            const l = s.labels[p.k], h = l.offsetHeight;
            let y = Math.max(p.y - h / 2, floor); y = Math.min(y, A.height - h);
            floor = y + h + 8;
            l.style.left = gx + "px"; l.style.top = y + "px"; l.style.right = "auto";
            const ly = y + h / 2, sx = gx - 4;
            const d = `M${sx},${ly} C${sx - 24},${ly} ${p.x + 30},${p.y} ${p.x + 9},${p.y}`;
            paths += `<path class="halo" d="${d}"/><path class="${p.k === pin ? "on" : ""}" d="${d}" marker-end="url(#${id})"/>`;
          });
        } else {
          // put each label on the screen, just above its target, on the roomier side
          vis.forEach((p) => {
            const l = s.labels[p.k], w = l.offsetWidth, h = l.offsetHeight;
            const left = p.x > A.width / 2;
            let x = left ? p.x - w - 26 : p.x + 26; x = Math.max(6, Math.min(A.width - w - 6, x));
            let y = p.y - h - 18; if (y < V.top - A.top + 4) y = p.y + 18;
            l.style.left = x + "px"; l.style.top = y + "px"; l.style.right = "auto";
            const ex = left ? x + w : x, ey = y + h / 2;
            const d = `M${ex},${ey} Q${p.x},${ey} ${p.x},${p.y + (y < p.y ? -8 : 8)}`;
            paths += `<path class="halo" d="${d}"/><path class="${p.k === pin ? "on" : ""}" d="${d}" marker-end="url(#${id})"/>`;
          });
        }
        g.innerHTML = paths;
      });
    };
    const scrollTo = (y, smooth) => {
      const img = S[cur].scr.querySelector("img");
      const top = Math.max(0, y * img.offsetHeight - vp.clientHeight * 0.42);
      vp.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
    };
    const setPin = (k, smooth = true) => {
      const s = S[cur]; pin = k;
      s.pts.forEach((p, j) => p.classList.toggle("on", j === k));
      s.labels.forEach((l, j) => l.classList.toggle("on", j === k));
      if (k >= 0) scrollTo(s.pins[k][1], smooth);
      layout();
    };
    const show = (i, smooth = true) => {
      if (i === cur) return;
      cur = i;
      S.forEach((s, j) => { const on = j === i; s.it.classList.toggle("on", on); s.btn.setAttribute("aria-expanded", on); s.scr.classList.toggle("on", on); s.bar.style.transform = "scaleX(0)"; });
      vp.scrollTop = 0;
      const img = S[i].scr.querySelector("img");
      if (!img.complete) img.addEventListener("load", layout, { once: true });
      setPin(S[i].pins.length ? 0 : -1, false);
      if (S[i].pins.length) requestAnimationFrame(() => scrollTo(S[i].pins[0][1], smooth));
    };
    const stop = () => { auto = false; fx.classList.remove("auto"); clearTimeout(timer); cancelAnimationFrame(raf); S.forEach((s) => (s.bar.style.transform = "scaleX(0)")); };
    const tick = () => { const p = Math.min(1, (performance.now() - t0) / total); S[cur].bar.style.transform = `scaleX(${p})`; if (p < 1 && auto) raf = requestAnimationFrame(tick); };
    const step = () => {
      if (!auto || !inView) return;
      const s = S[cur];
      if (pin < s.pins.length - 1) { setPin(pin + 1); timer = setTimeout(step, DWELL); return; }
      show((cur + 1) % S.length); run();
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
      s.labels.forEach((l, k) => { l.addEventListener("click", () => { stop(); setPin(k); }); l.addEventListener("pointerenter", () => { if (!auto) setPin(k); }); });
    });
    ["pointerdown", "wheel", "keydown", "touchstart"].forEach((ev) => fx.addEventListener(ev, () => auto && stop(), { passive: true }));
    vp.addEventListener("scroll", layout, { passive: true });
    const fit = () => { fx.classList.toggle("side", fx.dataset.frame !== "browser" && fx.clientWidth >= 820); layout(); };
    new ResizeObserver(fit).observe(fx);
    if (auto) fx.classList.add("auto");
    show(0, false); fit();
    new IntersectionObserver((es) => es.forEach((e) => {
      inView = e.isIntersecting;
      if (inView) { layout(); run(); } else { clearTimeout(timer); cancelAnimationFrame(raf); }
    }), { threshold: 0.45 }).observe(fx);
  });
})();
