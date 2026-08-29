# gusrberto-portfolio

Personal portfolio site, built with plain HTML/CSS/JS (no framework, no build step) so it can be
served directly by GitHub Pages.

## Structure

- `index.html` — single-page site (about, experience, projects, skills, education, contact).
- `assets/css/style.css` — design tokens and layout, shared visual language with the résumé.
- `assets/js/main.js` — theme toggle, mobile nav, scroll-based active link and reveal animations.
- `assets/resume/` — drop exported résumé PDFs here (e.g. `gustavo-melo-resume-en.pdf`) if you want to link them from the site.

## Running locally

No build step needed. Any static file server works, e.g.:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`. Save.
5. The site will be published at `https://gusrberto.github.io/gusrberto-portfolio/` (or your custom domain, if configured).

The `.nojekyll` file at the repo root tells GitHub Pages to serve the files as-is, without running
them through Jekyll first.
