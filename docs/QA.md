# Manual quality assurance

Use this checklist for changes that affect the website. Record the checks actually performed, browser and operating system, viewport, and any limitations in the pull request. This checklist describes the verification procedure; completed historical checks are recorded in [verification.md](verification.md).

## Build and content

- Run `npm run verify`.
- Confirm all eight projects have valid source links and matching case-study content.
- Check both screenshots for any project whose content or media changed.

## Desktop and mobile

- Check the homepage at a desktop width and a narrow viewport such as 390 × 844.
- Confirm the particle name, galaxy, project cards, text, and footer render without clipping or unintended horizontal scrolling.
- Resize the viewport and inspect the console for new errors.
- Open and close mobile navigation, follow a section link, and confirm scrolling is restored.

## Navigation and interactions

- Open a case study, refresh its URL, and return to the homepage's work section.
- Move a screenshot comparison with a pointer and keyboard; confirm the slider has a readable label and value.
- Use the walkthrough's previous, next, and step-selection controls; check touch swiping on mobile.
- Open a video dialog, play or open the video externally, and close the dialog.
- Confirm project, contact, and social links point to the intended destinations.

## Accessibility and resilience

- Navigate interactive controls with Tab and Shift+Tab and check that focus remains visible.
- Check dialog focus containment, Escape dismissal, and return of focus to the opener.
- Enable the operating system's reduced-motion setting and inspect the affected interactions.
- Check page headings, meaningful image alternatives, and accessible control labels.
- Where relevant, block external fonts or video requests and confirm the core content remains usable.

## Distribution checks

- Serve the root build with `npm run preview`; check the homepage and a direct case-study URL.
- Build with `npm run build:pages`, serve it with `npm run preview:pages`, and check `/portfolio/work/paneflo/`, refresh, screenshots, and return navigation.
- Confirm every `dist/work/<project-id>/index.html` and `dist/404.html` exist in the Pages build.
- Open `portable/index.html` directly in Chrome and check local screenshots and hash-route navigation.
- For hosting changes, repeat direct-link and refresh checks on the deployed website, and open an unknown path such as `/portfolio/missing/` and an unknown project such as `/portfolio/work/missing/` to confirm the site loads and lands on the homepage.
