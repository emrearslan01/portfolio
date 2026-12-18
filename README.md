# Portfolio site

Personal portfolio of Yunus Emre Arslan: a single static page with projects grouped by category.

Plain HTML, CSS and one small JavaScript file. No framework, no build step, no trackers; the fonts are stored in `assets/fonts`.

## Files

| File | Job |
|---|---|
| `index.html` | All content: hero, projects, about, contact |
| `style.css` | All styling; light and dark colours are CSS variables at the top |
| `main.js` | Theme switch, category filter, scroll animations |
| `assets/` | Fonts, favicon, project screenshots |

## Add a project

1. Put a screenshot in `assets/` (about 1600 px wide, `.webp` or `.jpg`).
2. In `index.html`, add an `<article class="card project spot reveal" data-category="...">` block inside `<div class="grid">`. A full example:

```html
<article class="card project spot reveal" data-category="data">
  <div class="cover" data-index="03"><img src="assets/my-project.webp" alt="What the screenshot shows"></div>
  <div class="card-body">
    <p class="tag-row"><span class="tag">Data</span></p>
    <h3>Project name</h3>
    <p>One or two sentences: the question, what you did, the result.</p>
    <p class="stack">SQL · Python · Power BI</p>
    <a class="link" href="https://github.com/emrearslan01/...">View project <span aria-hidden="true">↗</span></a>
  </div>
</article>
```

3. `data-category` takes one or more of `data`, `frontend`, `mobile`, `end-to-end`, separated by spaces. A new word creates a new filter button by itself; give it a readable name in `CATEGORY_NAMES` in `main.js`.
4. The filter buttons appear as soon as there are two projects. Remove the "More projects on the way" strip when the grid has three cards.
5. A larger project can use the same layout as the two at the top: copy an `<article class="feature ...">` block. Add `feature-small` for the smaller, mirrored version.

## Publishing

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to `main`.
One-time setting: **Settings → Pages → Source: GitHub Actions**.

## Run locally

Any static server works, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
