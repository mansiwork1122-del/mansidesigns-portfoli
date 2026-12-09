# Mansi Yadav · portfolio

A static site: plain HTML, CSS and JavaScript, with no build step.

## Where things are

- `index.html` is the home page: the connect-the-dots hero, About me, Work, Beyond work and Contact.
- `css/style.css` holds every style. The grid size is `--g` (40px, or 24px on phones). Colours are at the top, light first and then dark.
- `js/data.js` holds **all the content you'll edit**: email, links, the four projects, the words and previews on the dots, the tags, and the Beyond work popups.
- `js/main.js` handles behaviour: the theme switch, dots, drag tags, popups, copying your email, and snapping sections to the grid.
- `work/` will hold the four case study pages.
- `assets/` is for images and your resume PDF.

## Swapping placeholders for real content

- **Project image:** put it in `assets/` and set `image: "assets/teerth.jpg"` on that project in `js/data.js`.
- **Image on a dot:** add `image: "assets/sketch.jpg"` to that dot.
- **Portrait:** `assets/mansi.jpg`, cropped to the 7 × 9 cell frame in About me.
- **Email:** change `email` in `js/data.js`. It is a placeholder right now.

## The grid

Everything sits on a 40px grid (24px on phones). `main.js` does two things on load and on resize. It works out how many whole cells fit between the two-cell margins, so the work cards fill the width. It also pushes each text block down until its first baseline rests on a horizontal grid line. Keep line-heights as multiples of half a cell (20px), or of a full cell on phones, and new text will stay in step.

## Deploying on Vercel

1. Push this folder to a GitHub repository, with `index.html` at the top level.
2. In Vercel, choose **Add New → Project**, import the repo, set Framework Preset to **Other**, leave the build command empty, and deploy.
3. Add your domain under **Settings → Domains**.
