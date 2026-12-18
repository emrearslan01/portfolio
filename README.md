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
2. In `index.html`, copy one `<article class="card project ...">` block inside `<div class="grid">`.
3. Set `data-category` (`data`, `web`, `mobile`, or a new word: the filter button appears by itself).
4. Replace the placeholder in `<div class="cover">` with `<img src="assets/your-file.webp" alt="...">` and fill in the text and link.

## Publishing

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to `main`.
One-time setting: **Settings → Pages → Source: GitHub Actions**.

## Run locally

Any static server works, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
