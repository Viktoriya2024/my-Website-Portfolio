# Legacy portfolio data (not published)

This folder keeps the real project data and screenshots from the previous personal
portfolio, so nothing is lost. **Nothing in this folder is bundled or shown on the
VixDev website.** Vite only bundles files that are imported from `src/`, and this
folder lives outside `src/` and `public/`.

- `projects.js` — the four projects that were shown on the old portfolio, plus the
  commented-out Design Studio project. Each entry is marked with `needsDecision`.
- `images/` — the original screenshots and the old portrait photo.

Before publishing any of these as VixDev work, decide for each project whether it is:

- `client` — work done for your own client as VixDev / freelance,
- `professional` — work done as an employee or for an employer (do **not** present it as a VixDev client project; get permission if needed),
- `demo` — a training, study or personal project.

To publish one, copy the screenshot into `frontend/public/images/portfolio/` and add an
entry in `frontend/src/config/portfolio.js` (see the main README).
