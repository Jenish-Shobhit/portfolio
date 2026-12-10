# Architecture

The portfolio is a static React application built with Vite. It renders public content from local data and assets, with no server-side application or runtime API configuration.

## Application and routing

`src/main.jsx` mounts the application. `src/App.jsx` supplies the shared shell: navigation, background graphics, custom cursor, transitions, and routes.

- `/` renders `src/pages/Home.jsx` and its page sections.
- `/work/:id` renders the shared `src/pages/ProjectPage.jsx` layout using the matching project record.
- Other paths render the homepage.

Hosted builds use `BrowserRouter` with Vite's configured base path. Files opened through `file:` use `HashRouter`. `src/lib/navigation.js` defines the case-study route pattern and provides homepage section links for these contexts, and `src/lib/smoothScroll.js` manages scrolling and scroll locking. The page title, the navigation bar, and the galaxy renderer decide whether a path is a case study with `caseStudyAt()` from that file. It uses React Router's `matchRoutes`, so it accepts the trailing slash GitHub Pages adds and decodes percent-encoded paths the same way `<Routes>` does; any path it does not resolve gets the homepage's navigation and galaxy, matching the homepage that `<Routes>` renders there.

## Content and assets

`src/data/portfolio.js` exports profile information, project summaries, detailed case studies, experience, credentials, and walkthrough content. Keeping this material together lets the homepage and project pages share the same records.

Each project uses dark and light PNG screenshots in `public/assets/previews/`. The comparison component presents these images with pointer and keyboard controls. Asset URLs use the deployment base path, with relative paths for direct-file previews.

## Components and interaction

`src/components/` contains page sections and reusable interactions, including mobile navigation, screenshot comparisons, video dialogs, and the walkthrough deck. `src/lib/useDialogFocus.js` centralizes dialog focus behavior.

The Mission Control visualization and D agent conversation are client-side illustrations. The process walkthrough presents authored content about how the site is built and shipped, which [process.md](process.md) describes in full; it does not call an AI API.

## Graphics and styling

`src/components/Universe.jsx` dynamically imports the Three.js renderer in `src/three/universe.js`. Particle sampling, shaders, and scroll states live in `src/three/`; `universeBus.js` coordinates the renderer with page content. Shaders are GLSL strings tagged with `glsl` so editors can highlight them. The renderer is emitted as a separate chunk in hosted builds. A readable fallback is available if initialization fails.

Other Canvas interactions and lifecycle helpers live in `src/lib/`. The rule is that components clean up their listeners, observers, animation loops, timers, and graphics instances on unmount; the renderer's `dispose()` also releases its post-processing passes. `tests/cleanup.test.mjs` is a static guard for part of this rule: it fails when a source file adds an event listener type it never removes, or requests animation frames without ever cancelling one. It reads source text only, so it cannot confirm that the same function is removed or that timers are cleared. Reduced-motion behavior is handled in the renderer, scroll helper, and CSS.

`spaceStates.js` holds one galaxy pose for each page section. In a pose, `x` and `y` are offsets in half-viewports, `z` is depth, `s` is scale, `tilt` and `roll` are angles in radians, and `dim` is brightness. The renderer blends between poses as sections cross the middle of the viewport. It ignores resizes that report a zero-sized canvas, which DevTools and orientation changes can produce briefly.

`src/index.css` defines the visual system and custom components. `tailwind.config.js` supplies utility styling configuration.

## Build and verification

`vite.config.js` defines three build variants:

- Root hosting uses normal browser routes and `/` asset paths.
- GitHub Pages uses `/portfolio/`, generates a static entry page for each project, and copies the entry page to `404.html` so unknown paths load the site instead of GitHub's error page.
- Portable output inlines JavaScript and CSS and uses relative media paths.

`eslint.config.js` lints JavaScript, JSX, and CSS. A local rule rejects every comment, including GLSL comments inside the shader strings, which is why this document carries explanations that would otherwise sit beside the code. Lint does not read HTML. `tests/markup.test.mjs` fails if `index.html` contains an HTML comment (`<!--`), but nothing checks for `//` or `/* */` comments inside an inline `<script>` or `<style>` there.

`tests/build.test.mjs` uses Node.js's built-in test runner to validate content, local screenshots, root build assets, and portable packaging. Browser interaction and rendering checks are documented separately in [QA.md](QA.md).

## External services

Google Fonts supplies typography. YouTube provides thumbnail images and video playback through privacy-enhanced embeds. Project and contact links lead to external websites. No analytics, backend, model-provider requests, or messaging integrations are included. See [SECURITY.md](../SECURITY.md) for reporting and network details.

The original source and asset recovery is documented in [recovery.md](recovery.md).
