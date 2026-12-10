# Verification

Checked on 2026-11-13.

## Automated

- `npm run build`: production build passes; animation is a separate lazy-loaded chunk.
- `npm run build:portable`: direct-file preview builds successfully with inline JavaScript and CSS.
- `npm test`: all three checks pass, covering all eight case-study records, sixteen valid PNGs, production asset references, absence of the former hosting runtime, and portable preview packaging.
- `npm ci --dry-run --offline --ignore-scripts`: dependency lock validation passes. Registry URLs and SHA-512 integrity are recorded for all installed packages. Platform-specific optional build packages are included for other operating systems.
- A separate clean checkout passes a real `npm ci`, both builds, and all three tests with networking available. No copied local dependencies are required for a fresh installation.

## Google Chrome / DevTools

- Inspected the original deployment's DOM and Sources panel and recovered its published source maps.
- Opened the rebuilt portable preview directly from disk.
- Visually checked the desktop particle hero, galaxy background, project presentation, and Paneflo case study.
- Checked the 390 × 844 responsive viewport, two-line particle name, navigation menu opening/closing, and restoration of focus to its opener.
- Confirmed that Chrome exposes the case-study comparison as a labelled slider with its current value.
- Caught and corrected an invalid-particle-coordinate error during viewport resizing. A fresh mobile reload reports zero console messages.
- Started the normal Vite server at `http://127.0.0.1:5173/`, confirmed an HTTP response, and visually checked the live homepage in Chrome.
- Verified `/work/paneflo` navigation, direct page reload, and return to `/#work` on the development server.

## Improvements over the recovered baseline

- Standalone Vite build, pinned dependencies, lockfile, documentation, and CI checks.
- All project screenshots are local, including dark/light comparisons.
- Keyboard controls and pointer cancellation for comparison sliders.
- Labelled modal dialogs, keyboard focus containment, and focus restoration.
- Graceful animation import failure with a readable fallback.
- Guards for empty particle sampling and zero-sized canvas resizes.
- Direct-file preview for environments where opening a server port is restricted.
- Privacy-enhanced YouTube embeds, loaded when opened.

## Limits

Initial verification used the portable preview while localhost ports were restricted. Once normal network access became available, HTTP serving and development-server navigation were also verified. The production build uses normal URL routes and must be served with an SPA fallback. External project links, Google Fonts availability, and YouTube playback depend on their respective services. Not every case study was manually exercised; automated checks cover every case-study record and screenshot.

Domain purchase and AWS provisioning have not been performed.

## Repository documentation verification — 2026-11-15

- Root, portable, and GitHub Pages builds pass; all three existing automated tests pass.
- All eight generated GitHub Pages case-study entry pages match the main entry HTML, and its local asset references resolve.
- Forty relative documentation and image links resolve locally.
- All six GitHub YAML files parse; issue forms have the required top-level fields and unique field IDs.
- Package and lockfile metadata match, and `npm ci --dry-run --offline --ignore-scripts` passes.
- The MIT license matches the maintainer's Paneflo repository. Contributor policies, issue forms, support guidance, and technical documentation are adapted to this portfolio.

This update changes repository documentation, metadata, and maintenance configuration. Browser checks above remain the historical record from 2026-11-13. Builds still report the existing Browserslist data-age notice and the portable bundle-size warning.

## Repository tooling verification — 2026-12-09

- `npm run verify` passes on Node.js 22.14: lint, the root, portable, and GitHub Pages builds, and all four automated tests.
- On 2026-12-09 the verification workflow ran `npm ci` under Node.js 24.22.3 with npm 11.19.1. It failed because the lockfile lacked the optional dependencies `fsevents` and `@pkgjs/parseargs` ([run 48373266483](https://github.com/Jenish-Shobhit/portfolio/actions/runs/48373266483)), and passed, along with every later step, once they were added ([run 48373773144](https://github.com/Jenish-Shobhit/portfolio/actions/runs/48373773144)). npm 10 accepted the lockfile without them; npm 11, which ships with Node.js 24, rejects it.
- The workflows select Node.js 24 through `.nvmrc`, so the exact Node.js and npm releases follow GitHub's runner image, and the `actions/setup-node` step of each run logs them. On 2026-12-10 the verification workflow ran Node.js 24.23.0 with npm 11.21.3, and every step passed ([run 48546916173](https://github.com/Jenish-Shobhit/portfolio/actions/runs/48546916173)).
- Probe snippets with a comment in JavaScript, JSX, CSS, and a GLSL shader string each fail lint, and an inline `eslint-disable` directive does not suppress the failure. On 2026-12-10, lint covered 40 files, counted with `npx eslint --format json .`; the count changes as files are added or removed.
- The four shader strings are identical to the previous ones apart from the removed comment lines.
- The Claude Code hook passes clean files, skips ignored output and files outside the repository, and blocks a file that contains a comment.
- Google Chrome on macOS, with the GitHub Pages build served by `npm run preview:pages`: the particle name on the homepage and the galaxy on `/portfolio/work/paneflo/` render, and the console is empty after a reload.
- `npm run preview` serves a Pages build as a blank page, because requests under `/portfolio/assets/` receive the HTML fallback. `npm run preview:pages` replaces it for that build.

Not checked locally: Node.js 24, which the workflows now use; mobile viewports; and the deployment workflow, which runs only on `main`.
