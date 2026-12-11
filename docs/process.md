# Process

The owner describes a change in plain language in Claude Code. Claude Code acts as the orchestrator: it plans the work, hands it to subagents one at a time, and checks what each one returns. Since pull request #2, each change made this way reaches `main` through a pull request that passes CI and two independent reviewer agents.

The orchestrator works on one pull request at a time. It merges that pull request as soon as the `build` check is green, both reviewers approve, the review record is posted, and no question for the owner is open, without waiting to be asked, and it starts the next change only after the merge is deployed and checked. The owner set this rule on 10 December 2026. Before it, several pull requests could be open at once, and each waited for the owner to ask for the merge; the [worked example](#worked-example-9-and-10-december-2026) records what led to the change.

Where the site's original source came from is recorded in [recovery.md](recovery.md).

## Roles

| Role | Who | What they do |
| --- | --- | --- |
| Owner | Jenish Shobhit | Gives the brief in plain language, typed into Claude Code. Decides what only the owner can decide, before the work starts or as soon as the question comes up, and chooses the model the subagents run on. Is told when the queue stops. |
| Orchestrator | Claude Code | Plans the change, briefs one subagent at a time, and checks each subagent's work. Keeps the queue: one pull request at a time, merged when both reviewers approve, and checked on the live site before the next one starts. Of the people and agents in this process, it is the only one that pushes, files issues, opens pull requests, and merges; Dependabot opens its own dependency-update pull requests, which the orchestrator takes into the queue. |
| Subagents | Claude Code subagents, on the model the owner asks for | Do the implementation, research, and reviews, one after another, each from the orchestrator's brief. |
| Reviewers | `web-quality-reviewer` and `react-correctness-reviewer` | Two read-only subagents that independently review each pull request made through this process. One checklist is drawn from Addy Osmani's published work, the other from the React documentation Lauren Tan wrote. [review.md](review.md) has both. |
| CI | GitHub Actions | Runs the `build` check on every pull request, and deploys `main` to GitHub Pages. |

## From brief to live site

One change goes through every step below before the next one starts. Until step 11 is done, Claude Code opens no branch, briefs no subagent, and opens no pull request for the next change. Every branch therefore starts from the `main` it will merge into, so two changes in the queue cannot conflict, and the code the reviewers and CI approved is the code that lands. The ruleset on `main` does not require a branch to be up to date before it merges, so this order is what guarantees that. Nothing else merges into `main` while a change is in the queue: a Dependabot pull request waits its turn and is rebased onto the current `main` before it is reviewed.

1. **Brief.** The owner types the change into Claude Code. A brief can be one line: "See my portfolio, find one mistake, and push a PR." is one of the owner's messages in the Claude Code session, lightly corrected.
2. **Plan and ask.** Claude Code reads [CLAUDE.md](../CLAUDE.md) and the docs the change touches, and plans the work. A brief that needs several changes becomes a queue. Anything only the owner can decide is asked now, before the work starts: the owner's own words and project claims, a new dependency, analytics, a network call, or a repository setting. A question that comes up later is asked as soon as it comes up, so that no pull request is left waiting on one when it is ready to merge.
3. **Build.** Claude Code briefs one subagent at a time and checks its work before briefing the next. The work happens on a branch from the current `main` named `fix/...`, `feat/...`, `chore/...`, or `docs/...`, and a hook lints each `.js`, `.jsx`, `.mjs`, or `.css` file an agent edits or writes with Claude Code's Edit and Write tools.
4. **Pull request.** When the work checks out and `npm run verify` passes, Claude Code pushes the branch and opens a pull request from the [template](../.github/pull_request_template.md), listing only the checks that were actually run.
5. **CI.** GitHub Actions runs the `build` check: ESLint, including the rule that rejects comments in JavaScript and CSS; the root, portable, and Pages builds; and the Node test suite. Review starts once the check is green.
6. **Review.** `web-quality-reviewer` reviews the pull request first. `react-correctness-reviewer` then starts fresh with only the pull request number, so neither sees the other's report. Both only read and report.
7. **Fix and re-review.** Blocking and should-fix findings are fixed in new commits on the same branch, and each reviewer whose findings were fixed runs again on the new head commit.
8. **Review record.** The verdicts, what was fixed, and what was left open are posted on the pull request as a comment.
9. **Merge.** As soon as the `build` check is green on the head commit, both reviewers approve that commit, the review record is posted, and no question for the owner is open, Claude Code squash-merges the pull request, with a squash message written by hand. It does not wait to be asked.
10. **Deploy.** The merge to `main` starts two workflows. `Verify portfolio` runs the `build` check again on `main`, and `Deploy portfolio to GitHub Pages` builds the site and deploys it to <https://jenish-shobhit.github.io/portfolio/>.
11. **Post-deploy check.** Claude Code waits for both runs to pass, checks on the live site whatever the change made visible, and records the result as a comment on the pull request. For a change with nothing visible, the comment says so. If the check finds no problem, the next change starts, on a branch from the updated `main`.

If the reviewers cannot be brought to approve, a run on `main` fails after a merge, or the post-deploy check finds a problem, Claude Code stops the queue and reports to the owner. It does not start another change until the owner answers. A pull request the owner closes unmerged leaves the queue, and the next change starts from `main`.

Dependabot opens its own pull requests, so they can be open while another change is in the queue, but none merges out of turn. A patch or minor update to an npm package, and any GitHub Actions update, joins the queue as an ordinary item: Claude Code takes it up between other changes, Dependabot rebases it onto the current `main`, both reviewers review it, and it merges on approval. A major-version update to an npm package waits until the owner asks for it, and then goes through the same steps. GitHub Actions updates are queued whatever their version, because the workflows pin each action to a major version.

[review.md](review.md) has the full review steps, the severity scale, and the review record template.

## Guardrails

- **Protected `main`.** A GitHub ruleset on the default branch accepts changes only through pull requests. It requires linear history (squash or rebase merges), blocks force pushes and branch deletion, requires review conversations to be resolved, and requires the `build` check to pass. Only repository collaborators can open pull requests, and the owner is currently the only one.
- **No comments in code.** A local rule in [eslint.config.js](../eslint.config.js) fails on every comment in JavaScript, JSX, CSS, and the GLSL strings in `src/three/shaders.js`, and inline `eslint-disable` directives are switched off. A test fails on HTML comments in `index.html`. Intent goes into names, tests, commit messages, and these docs.
- **[CLAUDE.md](../CLAUDE.md).** The rules every Claude Code session starts from: the commands, the comment ban, matching each file's style, keeping the site static, preserving keyboard access, focus handling, and reduced motion, never committing build output, and the Git workflow.
- **Lint on edit.** A hook in [.claude/settings.json](../.claude/settings.json) runs [.claude/hooks/lint-edited-file.mjs](../.claude/hooks/lint-edited-file.mjs) after each Edit or Write tool call on a `.js`, `.jsx`, `.mjs`, or `.css` file, and reports any lint error back to the agent. Other file types, and changes made any other way, such as through shell commands, are left to `npm run lint` and CI.
- **A private folder.** `docs/private/` is ignored by Git. It keeps the owner's personal details and unpublished plans on the owner's machine, out of commits, issues, pull requests, and review comments.

## Worked example: 9 and 10 December 2026

The quotes are the owner's messages in the Claude Code session, lightly corrected.

1. **A bug on the live site.** From the brief "See my portfolio, find one mistake, and push a PR," the mistake found was a tab title. GitHub Pages serves case studies at `/work/<id>/` with a trailing slash, and the title code compared the path with `/work/<id>` exactly, so a shared or refreshed case-study link showed "Jenish Shobhit" instead of the project's name.
2. **Fixed, reviewed, and live.** The fix moved the title into `pageTitle()` in `src/lib/pageTitle.js`, which matched the path with React Router's `matchPath`, and added `tests/page-title.test.mjs` to check both forms of every case-study URL. Both reviewers approved it, the review record is on the pull request, and it merged as [#2](https://github.com/Jenish-Shobhit/portfolio/pull/2). After the deploy, the titles read from the live site were recorded in a [post-deploy check](https://github.com/Jenish-Shobhit/portfolio/pull/2#issuecomment-7589666561) on the pull request.
3. **The guardrails and the review process.** The repository scaffolding, `CLAUDE.md`, the comment ban, the lint hook, and the two reviewer agents with [review.md](review.md) merged as [#3](https://github.com/Jenish-Shobhit/portfolio/pull/3), after the reviewers' findings were fixed in a new commit and both reviewers ran again.
4. **A gap audit.** From the brief "Identify the gaps or optimisation we can do, create an issue, raise the PR, and done," Claude Code filed issues [#9](https://github.com/Jenish-Shobhit/portfolio/issues/9) to [#18](https://github.com/Jenish-Shobhit/portfolio/issues/18), covering routing, dependency updates, link previews, reduced motion, effect cleanup, React Compiler rules, fonts, CI, and content. It opened pull requests [#19](https://github.com/Jenish-Shobhit/portfolio/pull/19), [#20](https://github.com/Jenish-Shobhit/portfolio/pull/20), and [#21](https://github.com/Jenish-Shobhit/portfolio/pull/21) for issues #10, #9, and #14, within seconds of one another.
5. **Four open at once.** [#22](https://github.com/Jenish-Shobhit/portfolio/pull/22), which replaced the site's old build story with this process and added this document, was opened 22 minutes later, while the other three were still open. The four overlapped: all of them changed `docs/architecture.md`, #19 and #21 both changed `src/components/Universe.jsx`, and #19 and #22 both changed `src/components/Nav.jsx`. Both reviewers approved each one, and the review records were posted. Then all four waited, because the rule at the time was that nothing merged until the owner asked.
6. **One at a time.** The owner asked why none of them had merged, and then gave the rule this document now describes: "You have to work sequentially to avoid git conflicts. After approval, merge one, and then only move to the next." The four were squash-merged that way on 10 December 2026: #19 as `c08a2f6`, #20 as `4385209`, #21 as `0df1776`, and #22 as `5ab669e`. After each merge, the `Verify portfolio` and `Deploy portfolio to GitHub Pages` runs on `main` passed before the next merge started, and issues #10, #9, and #14 closed with their pull requests. After the last deploy, five paths on the live site were loaded in headless Google Chrome, and the results are in a [post-deploy check](https://github.com/Jenish-Shobhit/portfolio/pull/22#issuecomment-7591835659) on #22. It covers #19, #20, and #22, and it says what was not checked: #21's cleanup changes, which have no visible effect on a normal visit, and the pages at phone width.
7. **The rule written down.** In the same message the owner asked for a Claude Fable subagent to fix the process. The owner's earlier instruction had been "You act as the orchestrator, and Opus subagents do the work." That subagent wrote the rule into this document, [review.md](review.md), and `CONTRIBUTING.md`, and corrected the four lines on the site that still described the old rule. It left `CLAUDE.md` to Claude Code, because the change removed the owner's merge gate on one reading of "after approval". Claude Code then asked the owner what should happen once the check is green and both reviewers approve, offering three choices: merge straight away, ask the owner once and then merge, or ask only for changes a visitor would see. The owner chose the first, and Claude Code added the rule to `CLAUDE.md`. The first review of the pull request found that the four documents worded the rule differently and left some cases open. Before the fixes, the owner accepted the new site lines, asked for the model name to be dropped from two other lines, and chose how Dependabot's pull requests are handled. The pull request is [#23](https://github.com/Jenish-Shobhit/portfolio/pull/23).

## What the owner still does by hand

- Writes every brief.
- Owns the words. Profile and project claims are the owner's copy: agents fix errors in them but do not invent or embellish.
- Decides on anything that would add a dependency, analytics, or a network call, and on repository settings.
- Settles those questions before the work starts, or as soon as one comes up. A pull request with such a question open does not merge.
- Chooses the model the subagents run on.
- Decides what happens when the queue stops.
- Asks for each major-version update to an npm package. Dependabot's other updates join the queue without being asked for.

The owner no longer asks for each merge. The diff, the review record, and the post-deploy check stay on the pull request for the owner to read at any time.

## Limits

- **One model family.** The subagents and both reviewers run on Claude models, and reviewers from one model family tend to share blind spots. Two separate lenses reduce the overlap without removing it.
- **No person has to read the diff before it merges.** Until this rule, each merge waited for the owner to ask, which gave the owner a point at which to read the diff. Now a change that both reviewers approve reaches the live site without that step, and undoing it takes another pull request.
- **No browser.** The reviewers read code and run commands; they cannot see the page. Visible changes are checked in a browser against [QA.md](QA.md), and the pull request records which checks were run.
- **GitHub does not enforce the review or the order.** With one collaborator, GitHub's required approvals cannot provide review, and nothing in the ruleset stops a second pull request from being opened. Both rules are kept by the orchestrator. It works through the owner's GitHub account, so GitHub shows the same author on every pull request, comment, and merge in this process. The review record on each reviewed pull request and, from this rule on, its post-deploy check are the evidence.
- **A stop holds everything behind it.** Each change waits for the one before it to merge and deploy, and a stopped queue stays stopped until the owner answers.

The review's own limits, such as the React Compiler rules running only during review, are listed in [review.md](review.md#limits).
