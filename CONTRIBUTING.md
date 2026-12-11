# Contributing to the portfolio

This is Jenish Shobhit's personal portfolio. Bug reports and suggestions that improve reliability, accessibility, performance, or documentation are welcome through the [issue forms](https://github.com/Jenish-Shobhit/portfolio/issues/new/choose). Only repository collaborators can open pull requests, and the maintainer is currently the only collaborator, so propose a change in an issue. Profile details and project claims should remain accurate and approved by the maintainer.

The rest of this guide describes how changes are made.

## Development setup

Use Node.js 22.13 or later and npm. With nvm, run `nvm use` to select the version in `.nvmrc`, currently Node.js 24.

```sh
npm ci
npm run dev
```

See [docs/building.md](docs/building.md) for build variants and hosting requirements.

## Code guidelines

- Do not write comments in JavaScript, JSX, CSS, shader strings, or HTML. Lint fails on comments in JavaScript, JSX, CSS, and shader strings, and the tests fail on HTML comments (`<!--`) in `index.html`; nothing checks inline `<script>` or `<style>` in `index.html`. Inline `eslint-disable` directives are switched off. Put intent in names, tests, commit messages, and documentation.
- Match the surrounding JavaScript, JSX, and CSS conventions; use two spaces for indentation. There is no formatter, so leave unrelated lines as they are.
- Keep profile and project content in `src/data/portfolio.js` and shared case-study presentation in `src/pages/ProjectPage.jsx`.
- Preserve keyboard access, visible focus, accessible labels, dialog focus containment, and focus restoration.
- Respect reduced-motion preferences and dispose of animation loops, listeners, observers, and graphics resources when components unmount.
- Keep screenshot assets local and include both dark and light images for each project.
- Use Vite's base URL for deployed assets and preserve root, GitHub Pages, and portable routing.
- Keep the application static. Discuss dependencies and external integrations before adding them; never embed secrets in client code.
- Update documentation when commands, hosting requirements, or user-facing behavior change.

## Verification

Run the full check before pushing:

```sh
npm run verify
```

It runs lint, the root build, the portable build, the tests, and the GitHub Pages build in that order. The tests inspect the root build in `dist/`, so they have to run before the Pages build replaces it. Add or update tests for behavior that needs automated coverage; documentation-only changes do not require new tests.

For interaction or layout changes, use the relevant checks in [docs/QA.md](docs/QA.md) and describe what you checked in the pull request. Do not claim browser coverage or performance results you have not verified.

## Commits and pull requests

`main` is protected. Changes land through pull requests only: direct pushes, force pushes, and merge commits are blocked, the `build` check must pass, and review conversations must be resolved. Merge with squash or rebase.

Before merging, every pull request goes through the review in [docs/review.md](docs/review.md): two read-only Claude Code reviewer agents, one for web quality and one for React correctness, review it independently and one after the other. Fix blocking and should-fix findings in new commits, re-run the reviewer whose findings were fixed, and post the review record as a pull request comment. A pull request merges as soon as the `build` check is green on its head commit, both reviewers approve that commit, the review record is posted, and no question for the maintainer is open. The maintainer is not asked again at that point, so questions only the maintainer can answer, such as wording, project claims, or a new dependency, are asked before the work starts, or as soon as they come up.

Pull requests go one at a time. The next branch is cut from `main` only after the previous pull request has merged, the verification and deployment runs on `main` have passed, and the post-deploy check is posted and has found no problem, or after the maintainer has closed the previous pull request unmerged. [docs/process.md](docs/process.md) describes the whole sequence.

Use concise Conventional Commit subjects, such as `fix: restore focus after closing mobile navigation` or `docs: clarify GitHub Pages setup`. Keep each change focused and include the problem, resulting behavior, relevant issue links, and checks actually performed. Add screenshots for visual changes.

Do not commit generated `dist/` or `portable/` output, `node_modules/`, `.local/` artifacts, credentials, private screenshots, or unrelated changes. Update `package-lock.json` alongside dependency changes. Do not bump the package version unless the change calls for it.

## Reports and licensing

Use the [issue forms](https://github.com/Jenish-Shobhit/portfolio/issues/new/choose) for bugs and feature proposals. Report security issues privately as described in [SECURITY.md](SECURITY.md).

Contributions are accepted under the [MIT License](LICENSE). Review licenses before introducing third-party code or assets and identify their source in the pull request. Participation is subject to the [Code of Conduct](CODE_OF_CONDUCT.md).
