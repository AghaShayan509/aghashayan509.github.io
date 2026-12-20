# Agha Shayan portfolio

Professional portfolio for Agha Ahmed Shayan, Data Engineer and BI Developer in Frankfurt am Main.

- Website: https://aghashayan509.github.io/
- GitHub: https://github.com/AghaShayan509/aghashayan509.github.io

## Run locally

The site uses static HTML, CSS and JavaScript. No build or server-side services are required.

From this directory, run:

```sh
python -m http.server 8000
```

Open http://localhost:8000/. For updates to the project content, edit `data.js` and regenerate the static project pages:

```sh
node scripts/build-pages.cjs
```

## Maintenance

- Home page and structure: `index.html`
- Visual styling: `style.css`, `projects/project.css`
- Project data: `data.js`
- Portfolio interactions: `app.js`
- Original credential previews and metadata: `assets/`, `certificates.js`
- Original LinkedIn recommendations: `recommendations.js`, `recommendation-assets/`
- Project pages: `projects/<project-slug>/index.html`
- Public CV: `Agha-Shayan-CV.pdf`

For each new certificate, use the actual credential image, exact title, issuer, date and verification URL when available. Add new LinkedIn recommendations verbatim and use the original published attribution. Update the sitemap when adding a project.

GitHub Pages serves the root of the main branch. Commit changes to main after testing them locally, and confirm the Pages deployment in the repository's Actions tab.

See DESIGN.md, ASSETS.md, TESTING.md and TASKS.md for design, source attribution and verification details.
