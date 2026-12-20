// Content for the site. Edit text here; pages read from it.
// Placeholder art is drawn in SVG until real images go in /assets (set `image` to a path to use one).

window.SITE = {
  email: "mansiwork1122@gmail.com",
  // The write-to-me popup posts here (FormSubmit, no account needed). The first message ever sent
  // triggers a one-time "activate" email to the address above; click it and later messages arrive normally.
  formEndpoint: "https://formsubmit.co/ajax/mansiwork1122@gmail.com",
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
  if (kind === "network") { const n = Array.from({ length: 11 }, (_, i) => [60 + ((i * 97 + s * 31) % 290), 40 + ((i * 61 + s * 13) % 200)]); let l = "";
    n.forEach((a, i) => n.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 130) l += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${ink}" stroke-width=".8"/>`; }));
    return wrap(l + n.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 4 ? 5 : 10}" fill="${i % 4 ? ink : ol}"/>`).join("")); }
  if (kind === "tiles") { let t = ""; for (let x = 0; x < 8; x++) for (let y = 0; y < 6; y++) { const v = (x * 7 + y * 11 + s) % 5; t += `<rect x="${40 + x * 40}" y="${20 + y * 40}" width="38" height="38" fill="${["#b9c79a", "#9fb27a", "#d6dcc0", "#8a9a6a", "#c8cfa8"][v]}"/>`; }
    return wrap(t + `<rect x="160" y="100" width="118" height="78" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="219" cy="139" r="4" fill="${ink}"/>`); }
  if (kind === "arch") return wrap(`${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 70},230 v-90 a30,30 0 0 1 60,0 v90" fill="none" stroke="${ink}" stroke-width="1.4"/>`).join("")}<line x1="50" y1="230" x2="350" y2="230" stroke="${ink}" stroke-width="1.4"/><line x1="50" y1="90" x2="350" y2="90" stroke="${ol}" stroke-width="1.4"/>`);
  return wrap("");
};
