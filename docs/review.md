# Pull request review

**Pull requests go one at a time. Each one merges as soon as the `build` check is green on its head commit, both reviewer agents approve that commit, the review record is posted, and no question for the owner is open: not before, and without waiting for the owner to ask. The next change starts only after that merge is deployed and checked.**

The owner set this rule on 10 December 2026. Asked what should happen once the check is green and both reviewers approve, the owner was offered three choices: merge straight away, ask the owner once and then merge, or ask only for changes a visitor would see. The owner chose the first. [process.md](process.md) has the whole sequence from brief to live site and records what led to the rule.

`main` is protected, only repository collaborators can open pull requests, and the owner is currently the only collaborator, so GitHub's required approvals cannot provide review. Instead, two Claude Code reviewer agents with different lenses review every pull request before it merges, and the result is posted on the pull request as a comment. The checklists are drawn from published work by Addy Osmani (web performance and reviewing AI-written code) and Lauren Tan (the Rules of React and React Compiler documentation), adapted to this repository. [Sources](#sources) lists what was taken from where.

| Agent | Definition | Lens |
| --- | --- | --- |
| `web-quality-reviewer` | [.claude/agents/web-quality-reviewer.md](../.claude/agents/web-quality-reviewer.md) | Evidence and reviewability, JavaScript and dependency cost, runtime and rendering, Core Web Vitals risks, accessibility, resilience, build variants |
| `react-correctness-reviewer` | [.claude/agents/react-correctness-reviewer.md](../.claude/agents/react-correctness-reviewer.md) | Rules of React, effects and cleanup, React Compiler readiness, routing and state |

Both agents are read-only. They read the code, run `npm run verify` and other local checks, and report. They do not edit files, push, comment on GitHub, or merge.

## Steps

1. **Open the pull request.** Do this only when no other pull request is in review and the previous one has passed step 9 or has left the queue. A Dependabot pull request that is waiting its turn, or waiting for the owner to ask, does not count. Before the work starts, ask the owner about anything only the owner can decide: the owner's own words and project claims, a new dependency, analytics, a network call, or a repository setting. Branch from the current `main` as described in [CONTRIBUTING.md](../CONTRIBUTING.md) and fill in the pull request template.
2. **Wait for CI.** The `build` check must pass before review starts. Fix failures first; a reviewer would only report them.
3. **Run reviewer one, `web-quality-reviewer`,** on the pull request.
4. **Run reviewer two, `react-correctness-reviewer`,** after the first has finished. Start it fresh with only the pull request number, and do not show it the first report, so its judgment stays independent. Running them one after the other also stops two `npm run verify` runs from overwriting each other's `dist/`.
5. **Fix blocking and should-fix findings in new commits** on the same branch. Do not force-push; the history is squashed at merge. Nits are optional; say in the review record which ones were taken.
6. **Re-run each reviewer whose findings were fixed,** on the new head commit. If a fix changes code the other reviewer covers, re-run that one too. An approval belongs to a head commit, so any later commit needs a re-run by the reviewers whose lens it touches.
7. **Post the review record** as a pull request comment, using the [template](#review-record) below.
8. **Squash-merge straight away.** Once the `build` check is green on the head commit, both reviewers approve that commit, the review record is posted, and no question for the owner is open on the pull request, merge. Write the squash message by hand so that it describes the change as merged. Do not wait to be asked.
9. **Check the deploy.** Wait for the `Verify portfolio` and `Deploy portfolio to GitHub Pages` runs on `main` to pass. Check on the live site whatever the change made visible, and post the result on the pull request as a comment headed "Post-deploy check", saying what was loaded and what was not checked. For a change with nothing visible, say so. If the check finds a problem, stop and report to the owner. Otherwise start the next change, on a branch from the updated `main`.

If a finding looks wrong, answer it in the review record with evidence, then re-run that reviewer with the answer as context. Do not merge over an open blocking or should-fix finding.

If a question only the owner can answer comes up during the work or the review, ask it then. The pull request does not merge until the answer is recorded on it. New wording in the owner's voice is such a question. Correcting an error of fact or spelling in existing copy is not, as [CLAUDE.md](../CLAUDE.md) already allows.

If the reviewers cannot be brought to approve, a run on `main` fails after the merge, or the post-deploy check finds a problem, stop and report to the owner. Do not start another change until the owner answers. If the owner closes the pull request unmerged, it leaves the queue, and the next change starts from `main`.

Dependabot opens its own pull requests, so they can be open while another change is in the queue, but none merges out of turn. A patch or minor update to an npm package, and any GitHub Actions update, joins the queue as an ordinary item: it is taken up between other changes, Dependabot rebases it onto the current `main`, both reviewers review it, and it merges on approval. A major-version update to an npm package waits until the owner asks for it, and then goes through the same steps. GitHub Actions updates are queued whatever their version: the workflows pin each action to a major version, so every update Dependabot proposes for them is a major one. The owner chose this when the rule was written down.

Documentation-only pull requests go through the same steps. Most checklist items will be marked not applicable, which keeps those reviews short.

## Severity

| Severity | Meaning | Before merge |
| --- | --- | --- |
| **blocking** | Breaks `npm run verify`, a route, a build variant, keyboard access, or reduced-motion behavior; produces wrong output or a crash for a visitor; leaks a listener, observer, timer, animation loop, or GPU resource; weakens a test, lint rule, or CI step; adds a dependency or network call without approval; or makes the pull request description false in a way that matters. | Must be fixed. |
| **should-fix** | A real defect or regression with a narrower or latent trigger, such as an unexplained bundle increase, a missing accessible name, a new React Compiler rule violation, a dependency-array workaround, or code nobody can explain. | Must be fixed. |
| **nit** | No effect on behavior: naming, wording, a simpler equivalent. | Optional. |

A reviewer's verdict is `request changes` if it reports any blocking or should-fix finding, and `approve` otherwise. Every finding names `file:line`, what is wrong, the evidence (command output or a code reference), and a concrete failure scenario; a suspicion without evidence goes under "Not checked" instead. Problems that already exist on `main`, which the diff neither touches nor worsens, are listed as pre-existing and do not affect the verdict. Each report also lists what was checked and found fine, so the owner can see the coverage.

## Checklists

These are short forms. The agent definitions hold the full wording, so change both files together. Tags point to [Sources](#sources): `repo` marks a rule from this repository's own documentation, and `general` marks common practice not attributed to either author.

### Web quality: `web-quality-reviewer`

1. Every checkable claim in the description matches the diff and the command output. [A1, A3]
2. One concern per pull request, at a reviewable size: about 300 changed lines of code is comfortable, and well past 1,000 should be split. [A1, A2, A4]
3. No unexplained code: no dead code, unused exports, leftover debugging, or duplicates of helpers in `src/lib/`. [A1, A2, A4]
4. Tests, lint rules, `verify` steps, and CI are not weakened; changes to them get the closest reading. [A3]
5. Repository rules hold: no comments (including GLSL in template strings outside `src/three/shaders.js`, which lint does not scan), matching quotes and indentation, no committed build output or secrets. [A2, repo]
6. No new dependency, third-party script, font, or network call without the owner's approval. [A8, repo]
7. three.js stays in its lazy `universe` chunk, and entry-bundle growth is measured against `main` when imports or dependencies change. [A5, A7, A8]
8. Heavy or below-the-fold work loads on demand; new images are local, sized, and lazy unless first on screen. [A5, A7]
9. Animation loops stop on unmount and pause off screen; no per-frame allocation or layout thrashing; passive scroll and pointer listeners. [A5, general, repo]
10. Core Web Vitals risks are named (layout shift, delayed hero text, heavy input handlers), with numbers only when measured. Good is LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile. [A5, A6]
11. New controls work from the keyboard, show focus, and have accessible names; dialogs contain and restore focus. [A6, A9]
12. Anything new that moves respects `prefers-reduced-motion`, in CSS and in JavaScript. [A6, A9]
13. The page still works when WebGL, the graphics chunk, fonts, or video fail. [general, repo]
14. The root, Pages (`/portfolio/`, `/work/<id>/` with a trailing slash), and portable `file:` builds all work, with asset paths through `import.meta.env.BASE_URL`. [repo]

### React correctness: `react-correctness-reviewer`

1. Render is pure: no DOM writes, global assignments, module-level mutation, or impure calls such as `Math.random()` or `Date.now()` during render. [T1, T2]
2. `ref.current` is not read or written during render, apart from guarded one-time initialization. [T2]
3. Props, state, hook values, values passed to JSX, and the shared records in `src/data/portfolio.js` are never mutated in place. [T1, T2, repo]
4. Hooks run at the top level; components are rendered as JSX, defined at module scope, and never called as functions; hooks are not passed around. [T1, T2]
5. Effects only synchronize with external systems; derivable values are computed during render, not copied into state by an effect. [T2, T4]
6. Every effect cleans up what it starts: listeners, observers, animation frames, timers, and three.js resources. `React.StrictMode` remounts in development and exposes misses. [T1, general, repo]
7. Async results and scheduled callbacks cannot update state or the DOM after unmount. [general, repo]
8. Dependency arrays are honest: no ref tunneling to drop dependencies, no stale closures, no unstable objects as dependencies. [T4, T5]
9. No new violations of the React Compiler lint rules on changed lines. The repository's lint config does not enable them, so the reviewer runs them separately. [T2, T3]
10. Correctness does not depend on memoization or referential identity; manual `useMemo` and `useCallback` have a stated reason. [T4, T5]
11. Paths are matched with `useParams`, `useMatch`, or `matchPath`, never string equality, and links never hard-code `/portfolio/`. Both `BrowserRouter` and `HashRouter` work. [repo]
12. Unknown project ids land somewhere sensible, and any new path that must survive a refresh on Pages has an entry page. [repo]
13. State lives in one place and resets when navigation should reset it; focus and scroll code handles `null` refs. [T2, general]

## Running the reviewers

Start Claude Code in the repository, then ask for each review in turn, giving only the pull request number or branch name:

```text
@agent-web-quality-reviewer review pull request #12
```

When that report is in, start the second one the same way:

```text
@agent-react-correctness-reviewer review pull request #12
```

Typing `@` opens a typeahead of available agents. Plain requests such as "use the web-quality-reviewer agent to review pull request #12" also work. To run a whole session as one reviewer, start it with `claude --agent web-quality-reviewer`. Each subagent works in its own context and sees only what it is given, which is what keeps the two reviews independent.

The agents' tools are limited to Read, Grep, Glob, and Bash, and their instructions forbid edits, pushes, and GitHub writes. Bash could still change files, so read permission prompts: a reviewer should only need git and `gh` reads, the npm scripts, `node` for the React Compiler lint command, and temporary worktrees under `$TMPDIR`. The npm scripts are already allowed in `.claude/settings.json`; everything else prompts.

Neither agent has a browser. For visible changes, the [manual QA checklist](QA.md) still applies, and the pull request should record which checks were run.

## Review record

The session that ran the reviewers, or the owner, posts this as a pull request comment, for example with `gh pr comment <number> --body-file <file>`:

```markdown
## Review record

Head commit: `<sha>`
`build` check: passed (<link to the run>)

| Reviewer | Runs | Final verdict | Fixed | Left open |
| --- | --- | --- | --- | --- |
| web-quality-reviewer | 2 | approve at `<sha>` | should-fix 1 (`<commit>`) | nit 1 |
| react-correctness-reviewer | 1 | approve at `<sha>` | none | none |

Disputed findings: none, or each finding with the answer and its evidence.

Owner questions: none, or each question with the owner's answer and where it is recorded.

<details><summary>web-quality-reviewer: final report</summary>

Paste the final report here.

</details>

<details><summary>react-correctness-reviewer: final report</summary>

Paste the final report here.

</details>
```

## Limits

- Both agents run on the same model. Osmani's article on agentic review notes that reviewers from one model family tend to share blind spots and that differently built reviewers catch different bugs [A3]. Separate lenses reduce the overlap without removing it.
- No person has to read the diff before it merges. The same article says that a human owns the merge [A3]. This process followed that until 10 December 2026. Since then, at the owner's instruction, the Claude Code session that ran the reviewers merges on their two approvals. The owner can read the diff, the review record, and the post-deploy check at any time, and undoing a merged change takes another pull request.
- The React Compiler lint rules run only during review, not in CI. The repository does not use the compiler itself; the rules are a check on the Rules of React.
- Neither agent measures Core Web Vitals in a browser. They report risks from the code. No step in this process measures them, before or after a merge; that is left to the owner.

## Sources

Every source below was read while writing this process. Paraphrased; nothing is quoted.

### Addy Osmani

- **[A1]** [Code Review in the Age of AI](https://addyosmani.com/blog/code-review-in-the-age-of-ai/), January 2026. Pull requests carry evidence that the change works, such as tests or a demonstration; changes stay small; human review focuses on logic, security, and duplication; nobody commits code they cannot explain; solo developers lean on automated tests.
- **[A2]** [Treat AI-Generated Code as a Draft](https://addyosmani.com/blog/treat-ai-generated-code-as-a-draft/), November 2025. Read every line, run the code, review the tests first, enforce conventions with automated linting, split oversized changes, and treat the committer as the owner.
- **[A3]** [Agentic Code Review](https://addyosmani.com/blog/agentic-code-review/), June 2026. Match review depth to blast radius; refuse changes without evidence; use more than one reviewer, built differently, for code that matters; read changes to tests, lint, and coverage gates more closely than code; findings are advice and a human owns the merge.
- **[A4]** [agent-skills: code-review-and-quality](https://github.com/addyosmani/agent-skills/blob/main/skills/code-review-and-quality/SKILL.md). The change-size guidance (about 100, 300, and 1,000 lines), verifying on a clean checkout at the reviewed commit, separating pre-existing defects from regressions, ordering findings by impact, and ending with an explicit approve or request-changes verdict. Its severity labels differ from the scale used here.
- **[A5]** [agent-skills: performance-optimization](https://github.com/addyosmani/agent-skills/blob/main/skills/performance-optimization/SKILL.md). Measure before claiming an improvement; lazy-load heavy features; give images dimensions; watch for long main-thread tasks and layout thrashing in animation.
- **[A6]** [web-quality-skills](https://github.com/addyosmani/web-quality-skills), its [core-web-vitals](https://github.com/addyosmani/web-quality-skills/blob/main/skills/core-web-vitals/SKILL.md) and [accessibility](https://github.com/addyosmani/web-quality-skills/blob/main/skills/accessibility/SKILL.md) skills. The LCP, INP, and CLS thresholds at the 75th percentile; reserving space for images and injected content; keyboard operation, visible focus, dialog focus, reduced motion, and accessible names. The repository calls itself an unofficial collection.
- **[A7]** [The cost of JavaScript in 2019](https://v8.dev/blog/cost-of-javascript-2019), V8 blog, with Mathias Bynens. Avoid one large bundle, ship only the code a page needs and load the rest lazily, keep long tasks off the main thread, and remember that phones pay more for every kilobyte.
- **[A8]** [Start Performance Budgeting](https://addyosmani.com/blog/performance-budgets/), 2018. JavaScript weight as a budget checked on every pull request, and moving a feature off the critical path instead of exceeding the budget.
- **[A9]** [a11y tips for web dev](https://web.dev/articles/a11y-tips-for-web-dev), web.dev. Everything works from the keyboard, focus is visible and never trapped, focus moves into components that open, controls and images have text alternatives, and `prefers-reduced-motion` is respected.

### Lauren Tan

Lauren Tan has not, as far as this research found, written about code review as a practice. Her lens here comes from the React documentation she wrote: the rules the React Compiler depends on and the lint rules that check them.

- **[T1]** [Rules of React](https://react.dev/reference/rules), with [Components and Hooks must be pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure), [React calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks), and [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks). She wrote the initial version of these pages ([reactjs/react.dev#6680](https://github.com/reactjs/react.dev/pull/6680), 2024); others have edited them since. Idempotent render, side effects outside render, no DOM writes during render, immutable props, state, hook values, and JSX values, components rendered through JSX, hooks called at the top level and never passed around, and Strict Mode alongside the lint plugin to catch violations.
- **[T2]** [eslint-plugin-react-hooks rule reference](https://react.dev/reference/eslint-plugin-react-hooks), including the [purity](https://react.dev/reference/eslint-plugin-react-hooks/lints/purity), [refs](https://react.dev/reference/eslint-plugin-react-hooks/lints/refs), [immutability](https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability), [globals](https://react.dev/reference/eslint-plugin-react-hooks/lints/globals), [set-state-in-effect](https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect), and [static-components](https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components) pages. She added these pages ([reactjs/react.dev#7986](https://github.com/reactjs/react.dev/pull/7986), 2025). The list of compiler-backed rules the React reviewer runs, the fact that they work without adopting the compiler, and the alternatives each page gives. The reviewer also runs `void-use-memo`, which comes from the installed plugin's `recommended-latest` preset rather than from these pages.
- **[T3]** [React Compiler Beta Release](https://react.dev/blog/2024/10/21/react-compiler-beta-release), October 2024. The compiler relies on code following the Rules of React, and the lint rules are worth running before or without the compiler.
- **[T4]** [React Compiler v1.0](https://react.dev/blog/2025/10/07/react-compiler-1), October 2025, with Joe Savona and Mofei Zhang. Effects are for synchronizing with external systems; changing memoization can make effects fire more or less often; manual memoization stays as an escape hatch for effect dependencies.
- **[T5]** React Compiler [introduction](https://react.dev/learn/react-compiler/introduction) and [debugging](https://react.dev/learn/react-compiler/debugging) guides, rewritten by her in [reactjs/react.dev#7868](https://github.com/reactjs/react.dev/pull/7868), 2025. Runtime breakage under the compiler mostly comes from code that relies on memoization or referential identity for correctness, and the violations lint misses are the ones that cause it.

### Tooling

- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents), Anthropic. The agent file format and frontmatter fields, restricting tools for a read-only agent, and invoking agents with `@agent-<name>` or `claude --agent`.
