# My Portfolio

A simple, dependency-free personal portfolio page built with plain HTML, CSS, and JavaScript.

## Preview locally

Just open `index.html` in your browser — no build step, no install.

Or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

```
.
├── index.html   # page content
├── style.css    # styling
├── script.js    # small interactive touches
└── README.md
```

## Customize

- Swap in your name, bio, and links in `index.html`
- Update `LAUNCH_DATE` in `script.js` to when you first publish the site
- Add real project links under the "Selected work" section

## Deploy

This is a static site, so it works out of the box with:

- **GitHub Pages**: Settings → Pages → deploy from the `main` branch
- **Netlify** / **Vercel**: drag-and-drop the folder or connect the repo
