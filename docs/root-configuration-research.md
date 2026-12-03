# Root configuration research

Research date: December 3, 2026. This compares the project's single Next.js app with tool documentation and public repositories. Examples illustrate choices, not a universal standard.

## Configuration options

| File | Finding and recommended treatment |
| --- | --- |
| `package.json`, `package-lock.json` | Keep at the project root. npm says a lockfile outside the root project is ignored; it records the resolved dependency tree for reproducible installations. [npm lockfile documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) |
| `next.config.ts` | Keep at the application root. [Next.js config documentation](https://nextjs.org/docs/pages/api-reference/config/next-config-js) locates Next configuration in the project root. |
| `postcss.config.mjs` | Keep at the app root. [Next.js CSS documentation](https://nextjs.org/docs/pages/getting-started/css) uses this file to configure the PostCSS plugin; this project needs the Tailwind plugin. |
| `eslint.config.mjs` | A CLI `--config` argument can select another file, but default discovery uses `eslint.config.*`. Moving it means also accounting for direct CLI calls, hooks, and editors. Keep it discoverable at the root. [ESLint configuration documentation](https://eslint.org/docs/latest/use/configure/configuration-files) |
| `prettier.config.cjs` | Its existing JSON-compatible setting can live under the `prettier` key in `package.json`, which Prettier supports in its normal search. Keep the same options and remove the competing file. [Prettier configuration documentation](https://prettier.io/docs/configuration) |
| `.lintstagedrc` | Its existing object can live under the `lint-staged` key in `package.json`, which lint-staged supports. Preserve the patterns and commands, and remove the competing file. [lint-staged configuration documentation](https://github.com/lint-staged/lint-staged#configuration) |
| `tsconfig.json` | Keep at the app root for straightforward TypeScript and Next.js discovery. |

Combining the two small configurations saves two root files but makes `package.json` longer. Test config discovery and actual commands, especially the staged-file hook; it is not enough to check that the JSON parses.

## Repository comparisons

- [Vercel's Next.js subscription application](https://github.com/vercel/nextjs-subscription-payments) keeps its package manifest, lockfile, PostCSS and TypeScript configurations at the app root. It also uses a separate Prettier config. It is an example of a single application, not a nonprofit-specific reference.
- The Turborepo team's [Tailwind starter](https://github.com/vercel/turborepo/blob/main/examples/with-tailwind/README.md) has two Next.js applications and shared packages for ESLint, PostCSS/Tailwind and TypeScript. Shared packages serve multiple consumers; introducing this structure for one app would add complexity without that demonstrated need.
- [Cal.com](https://github.com/calcom/cal.diy) is a much larger scheduling platform with separate `apps` and `packages` directories. Its structure illustrates scaling boundaries, rather than evidence that a small project should adopt a monorepo.

## Future considerations

If the repository grows into multiple independently deployed apps, reconsider shared configuration packages and app folders. Until then, prefer conventional discovery and a short explanation of the remaining root files in contributor documentation. Revisit test and CI coverage as application behavior is added.

Context7 CLI library lookups did not return output during this investigation; the links above are direct primary-source documentation and repositories instead.
