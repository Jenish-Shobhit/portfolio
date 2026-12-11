<p align="center">
  <img src="public/favicon.svg" width="96" height="96" alt="Jenish Shobhit monogram">
</p>

<h1 align="center">Jenish Shobhit — Portfolio</h1>

<p align="center">
  Native applications, developer tools, and AI systems.<br>
  An interactive engineering portfolio with eight project case studies.
</p>

<p align="center">
  <a href="https://github.com/Jenish-Shobhit/portfolio/actions/workflows/verify.yml"><img alt="Build and tests" src="https://github.com/Jenish-Shobhit/portfolio/actions/workflows/verify.yml/badge.svg"></a>
  <a href="https://github.com/Jenish-Shobhit/portfolio/actions/workflows/pages.yml"><img alt="GitHub Pages deployment" src="https://github.com/Jenish-Shobhit/portfolio/actions/workflows/pages.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue"></a>
  <img alt="Node.js 22.13 or later" src="https://img.shields.io/badge/Node.js-%E2%89%A522.13-339933?logo=nodedotjs&amp;logoColor=white">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&amp;logoColor=black">
</p>

<p align="center">
  <a href="https://jenish-shobhit.github.io/portfolio/"><strong>Live website</strong></a> ·
  <a href="docs/building.md">Development and deployment</a> ·
  <a href="docs/architecture.md">Architecture</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

This repository contains the source for my personal portfolio. It presents selected work across native macOS applications, Rust developer tools, AI workflows, browser extensions, and technical education. Each case study describes the problem, implementation, and outcome, with local screenshots and links to the project.

## Features

- **Eight case studies.** Paneflo, Margin, Incident Response Agent, codeMap, Visual DSA, LearnTube, paneMorph, and PySpark, Three Ways.
- **Interactive presentation.** Particle typography, a scroll-driven Three.js galaxy, and dark/light screenshot comparisons.
- **Professional background.** Experience, credentials, contact links, and an illustrated overview of working with AI agents.
- **Responsive interactions.** Mobile navigation, keyboard-operated comparison sliders, dialog focus management, and reduced-motion handling.
- **Static deployment.** No backend, API keys, or environment configuration. Builds support a domain root, GitHub Pages, and a direct-file preview.

## Technology

| Area | Tools |
| --- | --- |
| Interface | React 18, React Router 6, Lucide React |
| Graphics | Three.js, custom shaders, Canvas |
| Styling and scrolling | Tailwind CSS 3, PostCSS, Lenis |
| Build | Vite 6, Node.js 22.13+, npm |
| Verification and hosting | ESLint, Node.js test runner, GitHub Actions, GitHub Pages |

## Getting started

Install Node.js **22.13 or later** and npm. The repository's `.nvmrc` selects Node.js 24 when using nvm.

```sh
git clone https://github.com/Jenish-Shobhit/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. No `.env` file is required.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Lint JavaScript, JSX, and CSS with ESLint |
| `npm run build` | Build for hosting at a domain root in `dist/` |
| `npm run build:pages` | Build for `/portfolio/`, including case-study entry pages, in `dist/` |
| `npm run build:portable` | Build a direct-file preview in `portable/` |
| `npm run preview` | Serve a root build from `dist/` |
| `npm run preview:pages` | Serve a GitHub Pages build from `dist/` under `/portfolio/` |
| `npm test` | Check project content, markup, screenshots, and root and portable build output |
| `npm run verify` | Run lint, the root and portable builds, the tests, and the Pages build in order |

The tests read generated files, and the root and Pages builds share `dist/`, so the order matters. One command runs every step in the right order:

```sh
npm run verify
```

The verification workflow runs the same steps on every pull request. Browser checks are listed in [docs/QA.md](docs/QA.md); the existing verification record is in [docs/verification.md](docs/verification.md).

## Project structure

```text
.claude/          Claude Code settings, the lint-on-edit hook, and reviewer agents
.github/          Issue forms, contributor support, and CI workflows
docs/             Build guide, architecture, QA, process, review, and source provenance
public/           Favicon and sixteen local project screenshots
src/
  components/     Page sections, navigation, dialogs, and interactions
  data/           Profile, case studies, credentials, and walkthrough content
  lib/            Navigation, focus, scrolling, and animation helpers
  pages/          Homepage and shared case-study page
  three/          Galaxy rendering, particle sampling, shaders, and scroll states
tests/            Content, markup, and generated-output checks
CLAUDE.md         Working rules for Claude Code sessions
eslint.config.js  Lint rules, including the ban on comments
vite.config.js    Root, GitHub Pages, and portable build configuration
```

To update profile or project content, start with [src/data/portfolio.js](src/data/portfolio.js). Presentation styles live in [src/index.css](src/index.css) and [tailwind.config.js](tailwind.config.js). See the [architecture guide](docs/architecture.md) for how the application fits together.

## Deployment

The website is hosted at **[jenish-shobhit.github.io/portfolio](https://jenish-shobhit.github.io/portfolio/)**. The [GitHub Pages workflow](.github/workflows/pages.yml) builds and deploys pushes to `main` and supports manual runs from the Actions tab.

`npm run build:pages` sets the `/portfolio/` base path and generates an entry page for each case study so direct links and refreshes resolve on GitHub Pages. For other hosts, use `npm run build` and configure application routes to return `index.html`.

The portable build opens directly from `portable/index.html` in Chrome and uses hash routes. Keep the generated directory together, including its `assets/` directory. Full instructions are in the [development and deployment guide](docs/building.md).

## Privacy and external services

The application includes no analytics, accounts, or backend. Google Fonts supplies typography. YouTube thumbnails load as they become visible, and privacy-enhanced video embeds load when a visitor opens a video. The AI workflow and chat visuals are simulations; they do not call an AI service or send messages. See [SECURITY.md](SECURITY.md) for the network surface and private reporting instructions.

## Documentation

- [Development and deployment](docs/building.md): prerequisites, build variants, hosting, and troubleshooting.
- [Architecture](docs/architecture.md): application structure, content, routing, graphics, and integrations.
- [Manual QA](docs/QA.md): browser checks for navigation, interaction, accessibility, and deployment.
- [Process](docs/process.md): how a change goes from the owner's brief to the live site, with the roles, guardrails, and a worked example.
- [Pull request review](docs/review.md): the two reviewer agents, their checklists, and the steps before every merge.
- [Verification record](docs/verification.md): completed checks and known limitations.
- [Source provenance](docs/recovery.md): recovery of the original owner-authorized source and assets.

## Contributing and support

Bug reports and suggestions are welcome through the [issue forms](https://github.com/Jenish-Shobhit/portfolio/issues/new/choose). Only repository collaborators can open pull requests, and the maintainer is currently the only collaborator. `main` is protected, and every change lands through a pull request that passes the verification workflow. [CONTRIBUTING.md](CONTRIBUTING.md) describes the workflow and the code rules, including the ban on comments. Follow the [Code of Conduct](CODE_OF_CONDUCT.md). For questions, see [Support](.github/SUPPORT.md). Report vulnerabilities privately using [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 Jenish Shobhit. Third-party packages retain their respective licenses.
