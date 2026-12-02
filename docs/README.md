# Shayan Shakeri — Portfolio

A static portfolio built with semantic HTML, modular CSS, and ES-module JavaScript. No frameworks or build step.

## Project structure

```
shayan-portfolio/
├── index.html              Page shell; JS fills in content
├── assets/                 Images, icons, fonts (optional)
├── css/                    main.css imports all modules in order
├── js/                     main.js is the entry point
├── data/content.js         Text, expertise, projects, principles, navigation
├── config/site-config.js   Name, title, contact links
└── docs/README.md          This file
```

## Run locally

ES modules require an HTTP server; opening `index.html` directly will not load the scripts.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Change personal information

Edit `config/site-config.js`. Replace the `TODO` values with your real email, GitHub URL, and LinkedIn URL. Contact links with placeholder values are shown as disabled until replaced.

Edit `data/content.js` for the hero, about text, expertise, projects, and principles.

## Add a project

Append an object to `projects` in `data/content.js`:

```js
{
  number: "04",
  name: "Project Name",
  category: "Category",
  description: "One or two sentences.",
  technologies: ["Tech A", "Tech B"],
  link: null, // or an external URL
}
```

## Change the color palette

Colors are CSS custom properties in `css/variables.css`. The brand colors are:

- `--color-accent` — #68212C
- `--color-highlight` — #877095
- `--color-highlight-light` — #D3D3E6

The dark backgrounds, surfaces, and borders are derived from the same hue family. Edit them in the same file.

## Publish

Upload the whole folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages). Keep `index.html` at the root.

Before publishing, replace the `TODO` contact values in `config/site-config.js`.
