// Content for the site. Edit text here; pages read from it.
// Placeholder art is drawn in SVG until real images go in /assets (set `image` to a path to use one).

window.SITE = {
  email: "hello@mansiyadav.design", // placeholder: replace with the real address
  links: [
    ["LinkedIn", "https://www.linkedin.com/"],
    ["Behance", "https://www.behance.net/"],
    ["Resume (PDF)", "assets/resume.pdf"]
  ],

  projects: [
    {
      slug: "imobile",
      title: "Redefining the mutual funds journey on iMobile",
      short: "Separating monitoring from buying, and giving investors' goals a place in a banking app.",
      tags: ["Fintech", "UX research", "Banking app"],
      year: "2026",
      colour: "#cfe6ff",
      art: "phone",
      image: null
    },
    {
      slug: "teerth-saathi",
      title: "Teerth Saathi, a volunteer captain app for Kumbh",
      short: "Helping one captain run fifty volunteers inside a crowd of millions, from her phone.",
      tags: ["Product design", "AI", "Hackathon"],
      year: "2025",
      colour: "#c6ef5a",
      art: "kumbh",
      image: null
    },
    {
      slug: "gambling-ecosystem",
      title: "Mapping the gambling ecosystem of India",
      short: "Who plays, who profits, and how the apps, ads and payments connect.",
      tags: ["Systems mapping", "Research"],
      year: "2024",
      colour: "#e5dcff",
      art: "network",
      image: null
    },
    {
      slug: "trinetra",
      title: "Trinetra, designing for remote sensing satellite imagery",
      short: "Helping analysts read the ground from orbit, one tile at a time.",
      tags: ["Geospatial", "Tools", "UX design"],
      year: "2023",
      colour: "#e7ebd6",
      art: "tiles",
      image: null
    }
  ],

  // Named dots on the home screen. kind: Project | Milestone | Image. `project` links the dot.
  dots: [
    { word: "people", kind: "Project", text: "Teerth Saathi: a phone for a captain in a crowd of millions", project: "teerth-saathi" },
    { word: "products", kind: "Project", text: "The mutual funds journey for iMobile", project: "imobile" },
    { word: "systems", kind: "Project", text: "Mapping the gambling ecosystem of India", project: "gambling-ecosystem" },
    { word: "maps", kind: "Project", text: "Trinetra: reading satellite imagery", project: "trinetra" },
    { word: "places", kind: "Milestone", text: "Architecture school, where the interest in systems began", colour: "#f4efe3", art: "arch" },
    { word: "cities", kind: "Image", text: "A sketch from a site visit", colour: "#ffd9bf", art: "arch" },
    { word: "rituals", kind: "Image", text: "Ghats at dawn, field notes", colour: "#ffd3e2", art: "river" },
    { word: "research", kind: "Milestone", text: "First field study, notebooks and all", colour: "#f4efe3", art: "network" }
  ],

  tags: [["PEOPLE", "--pink"], ["PLACES", "--sky"], ["SYSTEMS THINKING", "--lime"], ["FIELD RESEARCH", "--lilac"],
         ["SERVICE DESIGN", "--peach"], ["MAPPING", "--lime"], ["ARCHITECTURE", "--sky"], ["PROTOTYPING", "--pink"]],

  // Beyond work postcards. Front: picture + title. Back: what's written on it. Items marked sample: true are stand-ins.
  postcards: [
    { id: "library", title: "A peek at my personal library", greet: "Greetings from the bookshelf", bg: "#f0e4cc", rot: -5,
      front: ["assets/beyond/book.webp"], postage: "assets/beyond/book.webp",
      heading: "On the shelf",
      items: [["Mother Mary Comes To Me", "Arundhati Roy"], ["Invisible Cities", "Italo Calvino", true], ["The Death and Life of Great American Cities", "Jane Jacobs", true], ["Seeing Like a State", "James C. Scott", true]] },
    { id: "places", title: "Places in my camera roll", greet: "Wish you were here", bg: "#ece5cd", rot: 3.5,
      front: ["assets/beyond/street.webp", "assets/beyond/ghat.jpg", "assets/beyond/gallery.jpg"], postage: "assets/beyond/ghat.jpg",
      heading: "Tap a photo",
      photos: [["assets/beyond/street.webp", "Arches, signboards and an auto-rickshaw in a hurry"], ["assets/beyond/ghat.jpg", "Cotton candy by the ghat"],
               ["assets/beyond/bakery.jpg", "A bakery counter worth the detour"], ["assets/beyond/gallery.jpg", "At the gallery"],
               ["assets/beyond/painting.webp", "A painted wall that stared back"], ["assets/beyond/mapping-wall.jpg", "Mapping day, sticky notes everywhere"]] },
    { id: "mundane", title: "Recommendations for mundane life", greet: "Small things, lately", bg: "#f3e8d1", rot: -2.5,
      front: ["assets/beyond/coffee.webp", "assets/beyond/buns.webp", "assets/beyond/curry.webp"], postage: "assets/beyond/coffee.webp",
      heading: "Try these",
      items: [["A slow cappuccino before research calls", "", true], ["Long walks with no map", "", true], ["A good 0.38 gel pen", "", true], ["Sketching floor plans of cafés", "", true]] }
  ]
};

// Placeholder art, drawn to fill any box.
window.ART = function (kind, bg, seed) {
  const ink = "#161616", ol = "#7c7b22", s = seed || 0;
  const wrap = b => `<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="280" fill="${bg}"/>${b}</svg>`;
  if (kind === "phone") return wrap(`<rect x="150" y="40" width="100" height="200" rx="16" fill="#fff" stroke="${ink}" stroke-width="1.4"/><polyline points="164,170 184,150 200,160 218,120 236,128" fill="none" stroke="${ol}" stroke-width="2"/><rect x="164" y="190" width="72" height="16" rx="8" fill="${ink}"/><rect x="164" y="60" width="40" height="6" rx="3" fill="${ink}"/><rect x="164" y="74" width="60" height="6" rx="3" fill="#cfd8e3"/>`);
  if (kind === "river") { let d = ""; for (let i = 0; i < 70; i++) { const x = (i * 53 + s * 17) % 400, y = 60 + ((i * 37) % 180); if (Math.abs(y - (140 + Math.sin(x / 50) * 40)) > 24) d += `<circle cx="${x}" cy="${y}" r="2.2" fill="${ink}"/>`; }
    return wrap(`<path d="M0,140 ${Array.from({ length: 9 }, (_, i) => `L${i * 50},${140 + Math.sin(i) * 40}`).join(" ")}" fill="none" stroke="${ol}" stroke-width="22" stroke-linecap="round" opacity=".55"/>${d}`); }
  if (kind === "kumbh") {
    // Teerth Saathi: a river through zones, fifty volunteers, and a crowd building where nobody is.
    // Hover (or, on touch screens, scrolling into view) sends the four nearest volunteers to it.
    const H = [286, 118], fr = n => n - Math.floor(n);
    const ry = x => 210 - (x + 10) * 0.4 + Math.sin(x / 40) * 20;
    const v = []; for (let i = 1; v.length < 50 && i < 600; i++) {
      const x = 34 + 332 * fr(.5 + i * .7548776662 + s * .13), y = 52 + 174 * fr(.5 + i * .5698402910);
      if (Math.abs(y - ry(x)) > 24 && Math.hypot(x - H[0], y - H[1]) > 46 && !(x < 250 && y < 72) && !(x > 192 && y > 190)) v.push([Math.round(x), Math.round(y)]); }
    const near = v.map((p, k) => [Math.hypot(p[0] - H[0], p[1] - H[1]), k]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(a => a[1]);
    const ring = [[-15, -7], [14, -10], [-9, 13], [15, 9]];
    const dots = v.map((p, k) => { const n = near.indexOf(k); const t = n < 0 ? "" : ` class="tk-go" style="--dx:${H[0] + ring[n][0] - p[0]}px;--dy:${H[1] + ring[n][1] - p[1]}px;transition-delay:${n * 70}ms"`;
      return `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="${ink}"${t}/>`; }).join("");
    const river = `M-10,${ry(-10)} ` + Array.from({ length: 22 }, (_, k) => `L${k * 20},${ry(k * 20).toFixed(1)}`).join(" ");
    const f = `font-family="IBM Plex Mono,ui-monospace,monospace"`;
    return `<svg class="tk" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sketch of a river through zones, fifty volunteers as dots and a crowd building in Zone A with no one near it"><rect width="400" height="280" fill="${bg}"/>
<defs><radialGradient id="tkh${s}"><stop offset="0" stop-color="#e2563b" stop-opacity=".8"/><stop offset=".5" stop-color="#f3a23c" stop-opacity=".45"/><stop offset="1" stop-color="#f3a23c" stop-opacity="0"/></radialGradient></defs>
<path d="${river}" fill="none" stroke="${ol}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
<path d="M118,${ry(118).toFixed(0)} L96,40 M246,${ry(246).toFixed(0)} L222,250 M246,${ry(246).toFixed(0)} L380,250" fill="none" stroke="${ink}" stroke-width=".9" stroke-dasharray="3 4" opacity=".4"/>
<g ${f} font-size="9" fill="${ink}" opacity=".5"><text x="250" y="78">ZONE A</text><text x="40" y="164">ZONE E</text></g>
<circle class="tk-heat" cx="${H[0]}" cy="${H[1]}" r="44" fill="url(#tkh${s})"/>
<circle class="tk-pulse" cx="${H[0]}" cy="${H[1]}" r="10" fill="none" stroke="#e2563b" stroke-width="1.4"/>
${dots}
<text x="34" y="62" ${f} font-size="10" fill="${ink}">1 captain · 50 volunteers · 7 zones</text>
<g class="tk-a"><rect x="200" y="200" width="166" height="24" rx="12" fill="#fff"/><circle cx="214" cy="212" r="3.5" fill="#e2563b"/><text x="224" y="215.5" ${f} font-size="10" fill="${ink}">Crowd building, Zone A</text></g>
<g class="tk-b"><rect x="200" y="200" width="166" height="24" rx="12" fill="${ink}"/><circle cx="214" cy="212" r="3.5" fill="${bg}"/><text x="224" y="215.5" ${f} font-size="10" fill="#fff">AI sent 4 volunteers</text></g>
</svg>`;
  }
  if (kind === "network") { const n = Array.from({ length: 11 }, (_, i) => [60 + ((i * 97 + s * 31) % 290), 40 + ((i * 61 + s * 13) % 200)]); let l = "";
    n.forEach((a, i) => n.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 130) l += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${ink}" stroke-width=".8"/>`; }));
    return wrap(l + n.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 4 ? 5 : 10}" fill="${i % 4 ? ink : ol}"/>`).join("")); }
  if (kind === "tiles") { let t = ""; for (let x = 0; x < 8; x++) for (let y = 0; y < 6; y++) { const v = (x * 7 + y * 11 + s) % 5; t += `<rect x="${40 + x * 40}" y="${20 + y * 40}" width="38" height="38" fill="${["#b9c79a", "#9fb27a", "#d6dcc0", "#8a9a6a", "#c8cfa8"][v]}"/>`; }
    return wrap(t + `<rect x="160" y="100" width="118" height="78" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="219" cy="139" r="4" fill="${ink}"/>`); }
  if (kind === "arch") return wrap(`${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 70},230 v-90 a30,30 0 0 1 60,0 v90" fill="none" stroke="${ink}" stroke-width="1.4"/>`).join("")}<line x1="50" y1="230" x2="350" y2="230" stroke="${ink}" stroke-width="1.4"/><line x1="50" y1="90" x2="350" y2="90" stroke="${ol}" stroke-width="1.4"/>`);
  return wrap("");
};
