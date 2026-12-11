# Development and deployment

## Prerequisites

- Node.js 22.13 or later and npm. `.nvmrc` selects Node.js 24 with nvm.
- A modern browser for local checks. Chrome was used for the recorded browser verification.

No backend, API keys, or environment variables are required.

```sh
git clone https://github.com/Jenish-Shobhit/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the URL printed by Vite. Development and preview servers bind to `127.0.0.1` by default.

## Build variants

| Command | Output | Routing | Intended use |
| --- | --- | --- | --- |
| `npm run build` | `dist/` | Browser routes, base `/` | Static hosting at a domain root |
| `npm run build:pages` | `dist/` | Browser routes, base `/portfolio/` | This repository's GitHub Pages deployment |
| `npm run build:portable` | `portable/` | Hash routes, relative assets | Opening `index.html` directly in Chrome |

The root and Pages builds write to the same directory and replace its previous contents. The portable build uses a separate directory.

### Root build

```sh
npm run build
npm run preview
```

Upload `dist/` to a static host. Configure unknown application routes such as `/work/paneflo` to serve `/index.html`. Missing assets should return a missing-file response rather than HTML. If using a different base path, update the `base` setting in `vite.config.js` and verify navigation and asset loading.

### GitHub Pages

```sh
npm run build:pages
npm run preview:pages
```

Open the printed preview URL, which ends in `/portfolio/`. Plain `npm run preview` serves the same files from `/`, where the Pages build's asset paths do not resolve and the page stays blank. This build generates `work/<project-id>/index.html` for all eight case studies so GitHub Pages can serve direct links and refreshes without a custom server fallback. It also writes `404.html`, a copy of the entry page, which GitHub Pages serves with a 404 status for every other path under `/portfolio/`. The application then routes that path itself: an unknown project id returns to the homepage, and any other path renders the homepage.

The [Pages workflow](../.github/workflows/pages.yml) deploys pushes to `main` and can be triggered manually. In the repository's **Settings → Pages**, use **GitHub Actions** as the build and deployment source. Deployment uses GitHub's Pages environment and workflow token; no application secrets are needed.

For a fork, update the hard-coded `/portfolio/` base path if the repository name changes. Update public URLs and repository metadata as appropriate.

### Portable preview

```sh
npm run build:portable
```

Open `portable/index.html` directly in Chrome. Keep the entire generated directory together. JavaScript and CSS are inlined into the entry HTML; screenshots and the favicon remain separate local files. Routes use `#/work/<project-id>`.

This is a preview distribution. Google Fonts, video thumbnails, video playback, and external links still require internet access.

## Automated verification

```sh
npm run verify
```

This runs `npm run lint`, `npm run build`, `npm run build:portable`, `npm test`, and `npm run build:pages` in that order. The order matters: `npm test` expects root-build asset paths in `dist/`, and the Pages build replaces them.

Lint covers JavaScript, JSX, and CSS. It rejects comments, including GLSL comments inside the shader strings, and ignores inline `eslint-disable` directives, so rule changes belong in `eslint.config.js`.

The test suite checks that `index.html` has no HTML comments (`<!--`), case-study content, sixteen PNG screenshots, root build assets, lazy-loaded animation output, exclusion of the former hosting runtime, and portable packaging. The final command verifies that the Pages variant builds successfully.

The [verification workflow](../.github/workflows/verify.yml) runs these steps on pull requests and pushes to `main`. Its `build` check is required before a pull request can merge. Use [QA.md](QA.md) for browser checks and [verification.md](verification.md) for previous results.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Install or build fails immediately | Confirm `node --version` is at least 22.13 and run `npm ci` from the repository root |
| Lint reports a banned comment | Remove the comment and move the intent into a name, test, commit message, or document |
| Tests cannot find `dist/` or `portable/` files | Run the root and portable builds before `npm test` |
| Tests fail after a Pages build | Run `npm run build` to restore the root build, then rerun the tests |
| Pages build previews as a blank page | Serve it with `npm run preview:pages`, which applies the `/portfolio/` base path |
| Case-study refresh returns 404 | Use the Pages build on GitHub Pages, or configure the root host's application-route fallback |
| Assets fail under a repository subpath | Check Vite's base path and rebuild for the intended host |
| Direct-file preview has missing screenshots | Keep `portable/assets/` beside `portable/index.html` |
| Fonts or video do not load | Check the network and content-blocking settings; those resources use external services |

Generated directories and local development artifacts are ignored by Git. Deploy generated output through the workflow or your host; do not commit it.
