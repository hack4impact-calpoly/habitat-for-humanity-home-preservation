# Contributing

`main` is the only long-lived branch. Start each change on a short-lived branch from the latest `main`.

1. Run `git switch main` and `git pull --ff-only`.
2. Run `git switch -c <branch-name>` and `npm ci`.
3. Make your changes, then run `npm run lint` and `npm run build`.
4. Review your diff, stage the files you changed, and commit using the team’s commit format.
5. Run `git push -u origin <branch-name>` and open a pull request into `main`.

Fill out the PR template, link the issue if there is one, and describe what you verified. Include a screenshot for UI changes when it helps reviewers. Request a review and merge after approval and passing CI. Delete the feature branch after merge.

See [Getting started](getting-started.md) for local setup and development commands.
