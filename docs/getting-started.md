# Getting started

1. Install Node.js 24 and use the npm version that comes with it.
2. Clone the repository and open its root directory.
3. Run `npm ci` to install dependencies from the committed lockfile.
4. Run `npm run dev` and open [http://localhost:3000](http://localhost:3000).

The starter runs locally and builds without environment variables or secrets. When a feature needs configuration, document the required variables and how developers can obtain them.

## Development commands

| Command                        | What it does                                                        |
| ------------------------------ | ------------------------------------------------------------------- |
| `npm run lint`                 | Runs ESLint.                                                        |
| `npm run lint:fix`             | Runs ESLint and fixes issues it can resolve automatically.          |
| `npm run format`               | Formats the repository with Prettier.                               |
| `npm run build`                | Builds the production app and checks TypeScript.                    |
| `npm run start`                | Serves the production build locally.                                |
| `npm audit --audit-level=high` | Checks dependencies and fails for high or critical vulnerabilities. |

The pre-commit hook lints and formats staged files. Prettier and lint-staged settings are in `package.json`. VS Code settings and extension recommendations are included.

## Project structure

- [`src/app`](../src/app) contains routes, the root layout, and global CSS. Keep UI that is specific to one route near that route.
- Use `src/components` for UI shared across routes when it is needed.
- Use `public` for static assets that the app serves directly.
- [`docs`](.) contains project and contributor documentation.
- [`.github`](../.github) contains CI and issue and pull request templates.

See [Contributing](contributing.md) for the branch and review workflow.

For optional agent tooling, see the [MCP standard and pilot](mcp-standard.md).
