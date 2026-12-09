# Security policy

## Supported code

Security fixes target the current `main` branch and the website deployed from it. Older commits and downloaded portable builds do not receive separate updates.

## Reporting a vulnerability

Please do not disclose vulnerabilities in public issues. Use the repository's [private vulnerability reporting form](https://github.com/Jenish-Shobhit/portfolio/security/advisories/new) if enabled. If the form is unavailable, email [jenshobhit@gmail.com](mailto:jenshobhit@gmail.com) with the subject `Portfolio security report`.

Include the affected URL or commit, browser and operating system, reproduction steps, and potential impact. Use a minimal example and omit credentials or private visitor information. Allow time to investigate and prepare a fix before publishing details.

## Application surface

- The application is a static React website with no authentication, database, or application backend.
- Profile information, project content, and screenshots are public files committed to this repository.
- Google Fonts requests load typography from Google's font services.
- YouTube thumbnail requests are made as images become visible. Video frames use `www.youtube-nocookie.com` and are created when a visitor opens a video.
- The agent visualizations and chat sequence run locally as demonstrations. They do not connect to model providers or messaging services, and the voice walkthrough does not record microphone input.
- Contact and project links open external services. Those services and the hosting provider have their own privacy practices.
- The application includes no analytics or telemetry scripts.

## Development and deployment

No API keys or environment variables are required. Never add secrets to `src/`, `public/`, Vite environment variables, or generated output: browser bundles and static assets are publicly readable. Keep dependencies and their lockfile in sync, review dependency changes, and use `npm ci` for reproducible installs.

Report vulnerabilities in linked projects to their respective maintainers. This policy covers the portfolio repository and its own deployment.
