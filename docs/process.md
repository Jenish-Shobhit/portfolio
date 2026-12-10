# Process

The owner describes a change in plain language in Claude Code. Claude Code acts as the orchestrator: it plans the work, hands it to subagents running on Claude Opus one at a time, and checks what each one returns. Since pull request #2, each change made this way reaches `main` through a pull request that passes CI and two independent reviewer agents, and it merges only when the owner asks.

Where the site's original source came from is recorded in [recovery.md](recovery.md).

## Roles

| Role | Who | What they do |
| --- | --- | --- |
| Owner | Jenish Shobhit | Gives the brief in plain language, typed into Claude Code. Reads the diff and decides when a pull request merges. |
| Orchestrator | Claude Code | Plans the change, briefs one subagent at a time, and checks each subagent's work. Of the people and agents in this process, it is the only one that pushes, files issues, opens pull requests, and merges; Dependabot, which runs outside this process, opens its own dependency-update pull requests. |
| Subagents | Claude Code subagents on Claude Opus | Do the implementation, research, and reviews, one after another, each from the orchestrator's brief. |
| Reviewers | `web-quality-reviewer` and `react-correctness-reviewer` | Two read-only subagents that independently review each pull request made through this process. One checklist is drawn from Addy Osmani's published work, the other from the React documentation Lauren Tan wrote. [review.md](review.md) has both. |
| CI | GitHub Actions | Runs the `build` check on every pull request, and deploys `main` to GitHub Pages. |

## From brief to live site

1. **Brief.** The owner types the change into Claude Code. A brief can be one line: "See my portfolio, find one mistake, and push a PR." is one of the owner's messages in the Claude Code session, lightly corrected.
2. **Plan.** Claude Code reads [CLAUDE.md](../CLAUDE.md) and the docs the change touches, and plans the work.
3. **Build.** Claude Code briefs one Opus subagent at a time and checks its work before briefing the next. The work happens on a branch from `main` named `fix/...`, `feat/...`, `chore/...`, or `docs/...`, and a hook lints each `.js`, `.jsx`, `.mjs`, or `.css` file an agent edits or writes with Claude Code's Edit and Write tools.
4. **Pull request.** When the work checks out and `npm run verify` passes, Claude Code pushes the branch and opens a pull request from the [template](../.github/pull_request_template.md), listing only the checks that were actually run.
5. **CI.** GitHub Actions runs the `build` check: ESLint, including the rule that rejects comments in JavaScript and CSS; the root, portable, and Pages builds; and the Node test suite. Review starts once the check is green.
6. **Review.** `web-quality-reviewer` reviews the pull request first. `react-correctness-reviewer` then starts fresh with only the pull request number, so neither sees the other's report. Both only read and report.
7. **Fix and re-review.** Blocking and should-fix findings are fixed in new commits on the same branch, and each reviewer whose findings were fixed runs again on the new head commit.
8. **Review record.** The verdicts, what was fixed, and what was left open are posted on the pull request as a comment.
9. **Merge.** When both reviewers approve the head commit, CI is green, and the owner asks for the merge, Claude Code squash-merges the pull request.
10. **Deploy.** The merge to `main` starts the GitHub Pages workflow, which builds the site and deploys it to <https://jenish-shobhit.github.io/portfolio/>.

[review.md](review.md) has the full review steps, the severity scale, and the review record template.

## Guardrails

- **Protected `main`.** A GitHub ruleset on the default branch accepts changes only through pull requests. It requires linear history (squash or rebase merges), blocks force pushes and branch deletion, requires review conversations to be resolved, and requires the `build` check to pass. Only repository collaborators can open pull requests, and the owner is currently the only one.
- **No comments in code.** A local rule in [eslint.config.js](../eslint.config.js) fails on every comment in JavaScript, JSX, CSS, and the GLSL strings in `src/three/shaders.js`, and inline `eslint-disable` directives are switched off. A test fails on HTML comments in `index.html`. Intent goes into names, tests, commit messages, and these docs.
- **[CLAUDE.md](../CLAUDE.md).** The rules every Claude Code session starts from: the commands, the comment ban, matching each file's style, keeping the site static, preserving keyboard access, focus handling, and reduced motion, never committing build output, and the Git workflow.
- **Lint on edit.** A hook in [.claude/settings.json](../.claude/settings.json) runs [.claude/hooks/lint-edited-file.mjs](../.claude/hooks/lint-edited-file.mjs) after each Edit or Write tool call on a `.js`, `.jsx`, `.mjs`, or `.css` file, and reports any lint error back to the agent. Other file types, and changes made any other way, such as through shell commands, are left to `npm run lint` and CI.
- **A private folder.** `docs/private/` is ignored by Git. It keeps the owner's personal details and unpublished plans on the owner's machine, out of commits, issues, pull requests, and review comments.

## Worked example: 9 and 10 December 2026

The quoted briefs are the owner's messages in the Claude Code session, lightly corrected.

1. **A bug on the live site.** From the brief "See my portfolio, find one mistake, and push a PR," the mistake found was a tab title. GitHub Pages serves case studies at `/work/<id>/` with a trailing slash, and the title code compared the path with `/work/<id>` exactly, so a shared or refreshed case-study link showed "Jenish Shobhit" instead of the project's name.
2. **Fixed, reviewed, and live.** The fix moved the title into `pageTitle()` in `src/lib/pageTitle.js`, which matched the path with React Router's `matchPath`, and added `tests/page-title.test.mjs` to check both forms of every case-study URL. Both reviewers approved it, the review record is on the pull request, and it merged as [#2](https://github.com/Jenish-Shobhit/portfolio/pull/2). After the deploy, the titles read from the live site were recorded in a [post-deploy check](https://github.com/Jenish-Shobhit/portfolio/pull/2#issuecomment-7589666561) on the pull request.
3. **The guardrails and the review process.** The repository scaffolding, `CLAUDE.md`, the comment ban, the lint hook, and the two reviewer agents with [review.md](review.md) merged as [#3](https://github.com/Jenish-Shobhit/portfolio/pull/3), after the reviewers' findings were fixed in a new commit and both reviewers ran again.
4. **A gap audit.** From the brief "Identify the gaps or optimisation we can do, create an issue, raise the PR, and done," Claude Code filed issues [#9](https://github.com/Jenish-Shobhit/portfolio/issues/9) to [#18](https://github.com/Jenish-Shobhit/portfolio/issues/18), covering routing, dependency updates, link previews, reduced motion, effect cleanup, React Compiler rules, fonts, CI, and content. It opened pull requests [#19](https://github.com/Jenish-Shobhit/portfolio/pull/19), [#20](https://github.com/Jenish-Shobhit/portfolio/pull/20), and [#21](https://github.com/Jenish-Shobhit/portfolio/pull/21) for issues #10, #9, and #14. Each goes through the same loop before it merges.

## What the owner still does by hand

- Writes every brief.
- Reads the diff before asking for a merge, because the reviewers can share the blind spots of the model that wrote the change.
- Asks for every merge. Claude Code merges nothing until the owner does.
- Owns the words. Profile and project claims are the owner's copy: agents fix errors in them but do not invent or embellish.
- Decides on anything that would add a dependency, analytics, or a network call.

## Limits

- **One model family.** The subagents and both reviewers run on Claude models, and reviewers from one model family tend to share blind spots. Two separate lenses reduce the overlap without removing it, which is why the owner still reads the diff.
- **No browser.** The reviewers read code and run commands; they cannot see the page. Visible changes are checked in a browser against [QA.md](QA.md), and the pull request records which checks were run.
- **GitHub does not enforce the review.** With one collaborator, GitHub's required approvals cannot provide review, so the rule that both reviewers approve first is kept by the orchestrator and the owner. The review record posted on each reviewed pull request is the evidence.

The review's own limits, such as the React Compiler rules running only during review, are listed in [review.md](review.md#limits).
