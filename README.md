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
- **Portrait:** replace the `<svg>` inside `.portrait` in `index.html` with `<img src="assets/me.jpg" alt="Mansi Yadav">`.
- **Email:** change `email` in `js/data.js`. It is a placeholder right now.

## Deploying on Vercel

1. Push this folder to a GitHub repository, with `index.html` at the top level.
2. In Vercel, choose **Add New → Project**, import the repo, set Framework Preset to **Other**, leave the build command empty, and deploy.
3. Add your domain under **Settings → Domains**.
