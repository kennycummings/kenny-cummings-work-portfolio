# Kenny Cummings portfolio

[Public site](https://kennycummingsportfolio.netlify.app/)

The portfolio uses React, Vite and a static HTML document for each page. Regular links let the browser open a new page at the top and restore scroll position on Back. The mobile menu, filters, galleries and walkthrough use React.

## Local review

Use Node 22 or later. Install with `npm ci`, then run `npm run dev` for local edits. Check a release with `npm run lint`, `npm run build` and `npm run preview`. The build writes to `build/`. Preview serves the local files on the loopback interface.

## Maintenance

- Edit the case summaries, dates, screen descriptions, and page metadata in `src/data/work.js`.
- Edit the longer examples in `src/components/CaseStudy.jsx`. Use the project’s slug to associate an article with its data.
- Keep both résumé formats under `public/assets/` with the existing filenames. Update the Word document and export its PDF together.
- Source notes for images are in [Project media](docs/PROJECT-MEDIA.md). Keep public sharing cards under `public/assets/share/`.
- The route generator writes HTML, sitemap and robots files. `public/_redirects` preserves earlier project URLs on Netlify.

## Credits

Kenny Cummings led development. Dennis Itua helped with alignment and finishing touches on the earlier site. The code is covered by the [MIT license](LICENSE). Manrope is bundled with its [font license](public/assets/fonts/manrope-license.txt).
