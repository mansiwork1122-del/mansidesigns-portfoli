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
      image: "assets/thumbs/imobile.webp"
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
      image: "assets/thumbs/gambling-ecosystem.webp"
    },
    {
      slug: "trinetra",
      title: "Trinetra, asking satellite images questions in plain language",
      short: "A natural language interface for ISRO's satellite imagery challenge. 2nd overall at Inter IIT Tech Meet 2025.",
      tags: ["AI interface", "Geospatial", "UX design"],
      year: "2025",
      colour: "#e7ebd6",
      art: "tiles",
      image: "assets/thumbs/trinetra.webp"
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
    // Teerth Saathi: tents, a temple, ghats and the river, a crowd building at the temple gate and volunteers in orange lanyards.
    // Hover (or, on touch screens, scrolling into view) sends the four nearest volunteers to the crowd.
    const H = [312, 156], fr = n => n - Math.floor(n), pa = "#f4efe3", or = "#f08a24", rd = "#e2563b";
    const f = `font-family="IBM Plex Mono,ui-monospace,monospace"`;
    const tent = (x, y, w, c) => `<path d="M${x},${y} L${x + w / 2},${y - w * .62} L${x + w},${y} Z" fill="${c}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x + w / 2},${y} L${x + w / 2 - 4},${y - w * .2} M${x + w / 2},${y} L${x + w / 2 + 4},${y - w * .2}" stroke="${ink}" stroke-width="1"/><line x1="${x + w / 2}" y1="${y - w * .62}" x2="${x + w / 2}" y2="${y - w * .62 - 12}" stroke="${ink}" stroke-width="1"/><path d="M${x + w / 2},${y - w * .62 - 12} l9,3 -9,3 z" fill="${or}"/>`;
    const tents = [[34, 124, 34, pa], [64, 126, 42, "#fff"], [102, 123, 30, pa], [128, 126, 40, "#fff"], [164, 124, 32, pa], [192, 126, 44, "#fff"], [232, 124, 30, pa]].map(t => tent(...t)).join("");
    const temple = `<path d="M286,128 L286,104 Q298,70 314,54 Q330,70 342,104 L342,128 Z" fill="${pa}" stroke="${ink}" stroke-width="1.3"/><path d="M296,104 Q306,80 314,66 M332,104 Q322,80 314,66 M290,112 H338" fill="none" stroke="${ink}" stroke-width=".9"/><path d="M306,128 v-10 a8,8 0 0 1 16,0 v10" fill="${ink}"/><circle cx="314" cy="51" r="3" fill="${ink}"/><line x1="314" y1="48" x2="314" y2="34" stroke="${ink}"/><path d="M314,34 l14,4 -14,4 z" fill="${or}"/><path d="M342,128 L342,112 Q350,98 358,94 Q366,98 372,112 L372,128 Z" fill="#fff" stroke="${ink}" stroke-width="1.2"/>`;
    let crowd = ""; for (let i = 1; i < 150; i++) { const n = i < 70; const x = n ? H[0] + (fr(i * .618) - .5) * 96 * fr(i * .37 + .2) * 1.6 : 36 + 330 * fr(.5 + i * .7548776662), y = n ? H[1] + (fr(i * .414) - .5) * 40 * (.6 + fr(i * .29)) : 136 + 52 * fr(.5 + i * .5698402910);
      if (x > 30 && x < 372 && y > 132 && y < 190) crowd += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n ? 2.3 : 2}" fill="${ink}" opacity="${n ? .42 : .22}"/>`; }
    const fig = (x, y) => `<circle cx="${x}" cy="${y - 9}" r="3.3" fill="${ink}"/><path d="M${x - 5},${y + 4} Q${x - 5},${y - 5} ${x},${y - 5} Q${x + 5},${y - 5} ${x + 5},${y + 4} Z" fill="${ink}"/><path d="M${x - 2.6},${y - 4.5} L${x},${y} L${x + 2.6},${y - 4.5}" fill="none" stroke="${or}" stroke-width="1.6"/><rect x="${x - 1.6}" y="${y}" width="3.2" height="3" fill="${or}"/>`;
    const vols = [[46, 150], [88, 176], [124, 146], [150, 184], [182, 160], [214, 140], [236, 182], [258, 154], [356, 178], [362, 146], [270, 188], [108, 160]];
    const near = vols.map((p, k) => [Math.hypot(p[0] - H[0], p[1] - H[1]), k]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(a => a[1]);
    const ring = [[-26, 8], [24, 10], [-12, 22], [12, 24]];
    const people = vols.map((p, k) => { const n = near.indexOf(k); const a = n < 0 ? "" : ` class="tk-go" style="--dx:${H[0] + ring[n][0] - p[0]}px;--dy:${H[1] + ring[n][1] - p[1]}px;transition-delay:${n * 80}ms"`; return `<g${a}>${fig(...p)}</g>`; }).join("");
    const river = `<path d="M0,198 Q100,190 200,198 T400,196 V280 H0 Z" fill="${ol}" opacity=".42"/><path d="M40,214 q10,-4 20,0 t20,0 M150,226 q10,-4 20,0 t20,0 M300,214 q10,-4 20,0 t20,0 M60,240 q10,-4 20,0 t20,0" fill="none" stroke="${ink}" stroke-width=".9" opacity=".45"/>`;
    const ghat = `<path d="M30,192 H170 M38,197 H162 M46,202 H154" stroke="${ink}" stroke-width="1.1" opacity=".7"/>` + [66, 122].map(x => `<line x1="${x}" y1="192" x2="${x}" y2="176" stroke="${ink}"/><path d="M${x - 13},178 Q${x},164 ${x + 13},178 Z" fill="${x < 100 ? or : "#fff"}" stroke="${ink}" stroke-width="1.1"/>`).join("");
    const boat = `<path d="M120,222 H166 L158,231 H128 Z" fill="${pa}" stroke="${ink}" stroke-width="1.1"/><circle cx="142" cy="214" r="2.6" fill="${ink}"/><line x1="142" y1="217" x2="142" y2="222" stroke="${ink}" stroke-width="2"/><line x1="150" y1="212" x2="160" y2="232" stroke="${ink}"/>`;
    return `<svg class="tk" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of Kumbh: tents, a temple, ghats and the river, a crowd building at the temple gate and volunteers in orange lanyards"><rect width="400" height="280" fill="${bg}"/>
<defs><radialGradient id="tkh${s}"><stop offset="0" stop-color="${rd}" stop-opacity=".75"/><stop offset=".5" stop-color="#f3a23c" stop-opacity=".4"/><stop offset="1" stop-color="#f3a23c" stop-opacity="0"/></radialGradient></defs>
<line x1="20" y1="128" x2="380" y2="128" stroke="${ink}" stroke-width="1"/>${tents}${temple}
<circle class="tk-heat" cx="${H[0]}" cy="${H[1]}" r="50" fill="url(#tkh${s})"/>${crowd}
<circle class="tk-pulse" cx="${H[0]}" cy="${H[1]}" r="12" fill="none" stroke="${rd}" stroke-width="1.4"/>
${river}${ghat}${boat}${people}
<text x="34" y="62" ${f} font-size="10" fill="${ink}">1 captain · 50 volunteers · 7 zones</text>
<g class="tk-a"><rect x="180" y="206" width="186" height="24" rx="12" fill="#fff"/><circle cx="194" cy="218" r="3.5" fill="${rd}"/><text x="204" y="221.5" ${f} font-size="10" fill="${ink}">Crowd building at the gate</text></g>
<g class="tk-b"><rect x="180" y="206" width="186" height="24" rx="12" fill="${ink}"/><circle cx="194" cy="218" r="3.5" fill="${bg}"/><text x="204" y="221.5" ${f} font-size="10" fill="#fff">AI sent 4 volunteers</text></g>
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
