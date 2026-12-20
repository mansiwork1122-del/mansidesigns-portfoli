// Content for the site. Edit text here; pages read from it.
// Placeholder art is drawn in SVG until real images go in /assets (set `image` to a path to use one).

window.SITE = {
  email: "mansiwork1122@gmail.com",
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/mansi2003/"],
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
      slug: "trinetra",
      title: "Trinetra, asking satellite images questions in plain language",
      short: "A natural language interface for ISRO's satellite imagery challenge. 2nd overall at Inter IIT Tech Meet 2025.",
      tags: ["AI interface", "Geospatial", "UX design"],
      year: "2025",
      colour: "#e7ebd6",
      art: "tiles",
      image: "assets/thumbs/trinetra.webp"
    },
    {
      slug: "gambling-ecosystem",
      title: "Mapping the gambling ecosystem of India",
      short: "How prohibition pushed players offshore, why the illusion of control keeps them there, and where a campaign could reach people first.",
      tags: ["Systemic design", "Research", "Policy"],
      year: "2025",
      colour: "#e5dcff",
      art: "network",
      image: "assets/thumbs/gambling-ecosystem.webp"
    },
    {
      slug: "teerth-saathi",
      title: "Teerth Saathi, a volunteer captain app for Kumbh",
      short: "How one captain runs fifty volunteers inside a crowd of millions, from a phone she checks while walking. A two-day hackathon.",
      tags: ["Service design", "Public sector", "Mobile app"],
      year: "2025",
      colour: "#c6ef5a",
      art: "river",
      image: "assets/thumbs/teerth-saathi.webp"
    }
  ],

  // Named dots on the home screen. kind: Project | Milestone | Image. `project` links the dot.
  dots: [
    { word: "people", kind: "Project", text: "Teerth Saathi: running volunteers at Kumbh", project: "teerth-saathi" },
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

  // Beyond work: Mansi's bookshelf. Covers cropped from her reading list. h = spine height, w = spine width (px).
  // status defaults to "finished". type: serif | caps (serif capitals) | bold (sans capitals) | mono. "face" is the book shown face-out at first.
  face: "mother-mary",
  books: [
    { id: "sense-sensibility", title: "Sense and Sensibility", by: "Jane Austen", stars: 5, bg: "#bde3f4", fg: "#d81b7f", type: "serif", h: 254, w: 34 },
    { id: "seven-husbands", title: "The Seven Husbands of Evelyn Hugo", by: "Taylor Jenkins Reid", stars: 4, bg: "#1e4f31", fg: "#ecc86a", type: "bold", h: 262, w: 46 },
    { id: "women-without-men", title: "Women Without Men", by: "Shahrnush Parsipur", stars: 5, status: "currently reading", bg: "#2a2624", fg: "#f3eee8", type: "serif", h: 236, w: 34 },
    { id: "yellowface", title: "Yellowface", by: "R.F. Kuang", stars: 4, bg: "#f6d20f", fg: "#161616", type: "bold", h: 240, w: 38 },
    { id: "amrita-imroz", title: "Amrita and Imroz: In the Times of Love and Longing", short: "In the Times of Love and Longing", by: "Uma Trilok", stars: 4, bg: "#ede6d0", fg: "#7d2b2b", type: "serif", h: 222, w: 40 },
    { id: "mountains-echoed", title: "And the Mountains Echoed", by: "Khaled Hosseini", stars: 5, bg: "#585b9e", fg: "#f4efff", type: "serif", h: 250, w: 42 },
    { id: "broken-republic", title: "Broken Republic", by: "Arundhati Roy", stars: 3, status: "currently reading", bg: "#e9e4d7", fg: "#2b2b2b", type: "caps", h: 228, w: 36 },
    { id: "katabasis", title: "Katabasis", by: "R.F. Kuang", stars: 5, bg: "#1c3a33", fg: "#dca848", type: "caps", h: 266, w: 48 },
    { id: "pride-prejudice", title: "Pride and Prejudice", by: "Jane Austen", stars: 4, bg: "#d3dfc4", fg: "#a8503a", type: "caps", h: 248, w: 36 },
    { id: "forty-rules", title: "The Forty Rules of Love", by: "Elif Shafak", stars: 3, bg: "#d42a52", fg: "#fff3c4", type: "serif", h: 250, w: 42 },
    { id: "favourite-daughter", title: "Favourite Daughter", by: "Morgan Dick", stars: 4, bg: "#f4ecd4", fg: "#161616", band: "#2f9a5a", type: "bold", h: 228, w: 36 },
    { id: "library", title: "What You Are Looking For Is in the Library", by: "Michiko Aoyama", stars: 4, bg: "#f2cfc6", fg: "#2b2b2b", type: "serif", h: 246, w: 42 },
    { id: "silk-roads", title: "The Silk Roads", by: "Peter Frankopan", stars: 4, bg: "#2b3f8e", fg: "#f2e5c4", type: "caps", h: 270, w: 50 },
    { id: "mother-mary", title: "Mother Mary Comes To Me", by: "Arundhati Roy", stars: 5, bg: "#d6201d", fg: "#fff", split: "#f3efe6", type: "serif", h: 244, w: 44 }
  ]
};

// Placeholder art, drawn to fill any box.
window.ART = function (kind, bg, seed) {
  const ink = "#161616", ol = "#7c7b22", s = seed || 0;
  const wrap = b => `<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="280" fill="${bg}"/>${b}</svg>`;
  if (kind === "phone") return wrap(`<rect x="150" y="40" width="100" height="200" rx="16" fill="#fff" stroke="${ink}" stroke-width="1.4"/><polyline points="164,170 184,150 200,160 218,120 236,128" fill="none" stroke="${ol}" stroke-width="2"/><rect x="164" y="190" width="72" height="16" rx="8" fill="${ink}"/><rect x="164" y="60" width="40" height="6" rx="3" fill="${ink}"/><rect x="164" y="74" width="60" height="6" rx="3" fill="#cfd8e3"/>`);
  if (kind === "river") { let d = ""; for (let i = 0; i < 70; i++) { const x = (i * 53 + s * 17) % 400, y = 60 + ((i * 37) % 180); if (Math.abs(y - (140 + Math.sin(x / 50) * 40)) > 24) d += `<circle cx="${x}" cy="${y}" r="2.2" fill="${ink}"/>`; }
    return wrap(`<path d="M0,140 ${Array.from({ length: 9 }, (_, i) => `L${i * 50},${140 + Math.sin(i) * 40}`).join(" ")}" fill="none" stroke="${ol}" stroke-width="22" stroke-linecap="round" opacity=".55"/>${d}`); }
  if (kind === "network") { const n = Array.from({ length: 11 }, (_, i) => [60 + ((i * 97 + s * 31) % 290), 40 + ((i * 61 + s * 13) % 200)]); let l = "";
    n.forEach((a, i) => n.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 130) l += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${ink}" stroke-width=".8"/>`; }));
    return wrap(l + n.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 4 ? 5 : 10}" fill="${i % 4 ? ink : ol}"/>`).join("")); }
  if (kind === "tiles") { let t = ""; for (let x = 0; x < 8; x++) for (let y = 0; y < 6; y++) { const v = (x * 7 + y * 11 + s) % 5; t += `<rect x="${40 + x * 40}" y="${20 + y * 40}" width="38" height="38" fill="${["#b9c79a", "#9fb27a", "#d6dcc0", "#8a9a6a", "#c8cfa8"][v]}"/>`; }
    return wrap(t + `<rect x="160" y="100" width="118" height="78" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="219" cy="139" r="4" fill="${ink}"/>`); }
  if (kind === "arch") return wrap(`${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 70},230 v-90 a30,30 0 0 1 60,0 v90" fill="none" stroke="${ink}" stroke-width="1.4"/>`).join("")}<line x1="50" y1="230" x2="350" y2="230" stroke="${ink}" stroke-width="1.4"/><line x1="50" y1="90" x2="350" y2="90" stroke="${ol}" stroke-width="1.4"/>`);
  return wrap("");
};
