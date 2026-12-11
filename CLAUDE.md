# Portfolio

Jenish Shobhit's portfolio: a static React 18 site built with Vite and deployed to GitHub Pages at https://jenish-shobhit.github.io/portfolio/. It has no backend, API keys, or environment variables.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies. Needs Node.js 22.13 or later; `.nvmrc` selects 24. |
| `npm run dev` | Development server on `127.0.0.1`. |
| `npm run lint` | ESLint over JavaScript, JSX, and CSS. Warnings fail. |
| `npm test` | Node test runner. It reads `dist/` and `portable/`, so build both first. |
| `npm run verify` | Lint, root build, portable build, tests, then the Pages build. Run it before every push. |
| `npm run preview` | Serve the root build from `dist/`. |
| `npm run preview:pages` | Serve the Pages build under `/portfolio/`. |

`npm run build` and `npm run build:pages` both write to `dist/`. The tests expect the root build, so the Pages build has to come after `npm test`. `npm run verify` runs everything in the right order.

## Rules

- **No comments.** Do not write comments in JavaScript, JSX, CSS, GLSL shader strings, or HTML. `npm run lint` fails on them in JavaScript, JSX, CSS, and the shader strings, and `npm test` fails on `<!--` in `index.html`. Nothing checks inline `<script>` or `<style>` in `index.html`. Inline `eslint-disable` directives are switched off. Put intent in names, tests, commit messages, and `docs/`. Change lint behavior in `eslint.config.js`.
- **Match the file you are in.** Use double quotes in `src/`, single quotes in `tests/` and `vite.config.js`, and two-space indentation. There is no formatter, so leave lines you are not changing alone.
- Profile and project content lives in `src/data/portfolio.js`. Project claims are the owner's copy: fix errors, but do not invent or embellish.
- Keep the site static. Ask before adding dependencies, analytics, or network calls.
- Preserve keyboard access, focus handling, and reduced-motion behavior. Clean up listeners, observers, and animation loops on unmount.
- Never commit `dist/`, `portable/`, `node_modules/`, or `.local/`.

## Layout

- `src/App.jsx`: shell, router, and routes. Hosted builds use `BrowserRouter` with Vite's base path; `file:` previews use `HashRouter`.
- `src/pages/`: the homepage and the shared case-study page.
- `src/components/`: page sections and interactions.
- `src/three/`: the Three.js galaxy, shaders, and per-section poses.
- `src/lib/`: scrolling, focus, navigation, and canvas helpers.
- `tests/`: content, markup, and build-output checks.
- `vite.config.js`: the root, Pages (`/portfolio/`), and portable build variants.
- `.claude/agents/`: the two read-only pull request reviewers, `web-quality-reviewer` and `react-correctness-reviewer`.

`docs/architecture.md`, `docs/building.md`, `docs/QA.md`, and `docs/review.md` have the detail. `docs/process.md` describes how a change goes from brief to live site.

## Things that have gone wrong before

- GitHub Pages serves case studies at `/work/<id>/`, with a trailing slash. Match paths with the router's `matchPath` or `useMatch`, never with string equality.
- `npm run preview` serves a Pages build with broken asset paths and a blank page. Use `npm run preview:pages`.

## Git workflow

- `main` is protected. Every change goes through a pull request. Direct pushes, force pushes, and merge commits are blocked, and the `build` check must pass.
- **One pull request at a time.** Do not start the next change (no branch, no subagent, no pull request) until the previous pull request is merged, the `Verify portfolio` and `Deploy portfolio to GitHub Pages` runs on `main` have passed, and the post-deploy check is posted and found no problem. Nothing else merges into `main` in the meantime.
- Ask the owner about anything only the owner can decide before the work starts, or as soon as it comes up: the owner's words and project claims, a dependency, analytics, a network call, or a repository setting. A pull request with such a question open does not merge until the answer is recorded on it.
- Branch from the current `main` as `fix/...`, `feat/...`, `chore/...`, or `docs/...`. Keep one concern per pull request.
- Write commit subjects as Conventional Commits in the imperative mood, such as `fix: restore focus after closing the menu`. Explain why in the body.
- Fill in `.github/pull_request_template.md`, and list only the checks that were actually run.
- For visible changes, check the result in a browser against `docs/QA.md` first.
- After the `build` check passes, run `web-quality-reviewer`, then `react-correctness-reviewer`, independently. Fix blocking and should-fix findings in new commits, re-run the reviewer whose findings were fixed, and post the review record on the pull request. `docs/review.md` has the steps.
- **Merge on approval.** When the `build` check is green on the head commit, both reviewers approve that commit, the review record is posted, and no question for the owner is open, squash-merge straight away with a hand-written message. Do not merge before that, and do not wait to be asked. Then wait for both runs on `main`, check the live site, and post a "Post-deploy check" comment on the pull request.
- If the reviewers cannot be brought to approve, a run on `main` fails after a merge, or the post-deploy check finds a problem, stop and report to the owner. Do not start another change until the owner answers. A pull request the owner closes unmerged leaves the queue.
- Dependabot opens its own pull requests, and none merges out of turn. A patch or minor update to an npm package, and any GitHub Actions update, joins the queue as an ordinary item: take it up between other changes, have Dependabot rebase it onto the current `main`, run both reviewers, and merge on approval. A major-version update to an npm package waits until the owner asks for it.
