# Portfolio site

Personal portfolio of Yunus Emre Arslan: a single static page: intro, projects, experience, skills, about, contact.

Plain HTML, CSS and one small JavaScript file. No framework, no build step, no trackers; the fonts are stored in `assets/fonts`.

## Files

| File | Job |
|---|---|
| `index.html` | All content |
| `style.css` | All styling; light and dark colours are CSS variables at the top |
| `main.js` | Theme switch, category filter, in-page demos |
| `assets/` | Fonts, favicon, project screenshots |

## Add a project

1. Put a screenshot in `assets/` (about 1440 px wide, `.webp` or `.jpg`).
2. In `index.html`, copy one `<article class="project" data-category="...">` block inside the Projects section and change the text. Every project has the same layout: text on the left, a preview on the right.

```html
<article class="project" data-category="data">
  <div class="project-text">
    <p class="meta"><span class="index">06</span>Data · Reporting</p>
    <h3>Project name</h3>
    <p class="summary">Two or three sentences: the question, what you did, the result.</p>
    <dl class="stats">
      <div><dt>42%</dt><dd>what the number means</dd></div>
      <div><dt>3</dt><dd>second number</dd></div>
      <div><dt>120</dt><dd>third number</dd></div>
    </dl>
    <p class="stack">SQL · Python · Power BI</p>
    <div class="actions">
      <a class="button primary" href="https://github.com/emrearslan01/..." target="_blank" rel="noreferrer">Code &amp; docs <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <a class="browser shot" href="https://..." target="_blank" rel="noreferrer" aria-label="Open the project">
    <span class="browser-bar"><b>example.com</b></span>
    <img src="assets/my-project.webp" alt="What the screenshot shows" width="1440" height="810" loading="lazy">
  </a>
</article>
```

3. `data-category` takes one or more of `data`, `frontend`, `mobile`, `end-to-end`, separated by spaces. A new word creates a new filter button by itself; give it a readable name in `CATEGORY_NAMES` in `main.js`.
4. For a demo that runs inside the page, copy a `<div class="browser demo" data-src="...">` block from the first two projects instead of the screenshot. Nothing is loaded until the visitor clicks.

## Design rules

Nothing moves and nothing glows. One typeface (Inter) plus a monospace for small labels, one accent colour for focus outlines, the same layout for every project. Light and dark colours are the variables at the top of `style.css`.

## Publishing

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to `main`.
One-time setting: **Settings → Pages → Source: GitHub Actions**.

## Run locally

Any static server works, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
