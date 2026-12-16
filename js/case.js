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
