# {{ PACKAGE_NAME }}

{{ PACKAGE_DESCRIPTION }}

## Tech Stack

- **Runtime**: Node.js ≥ 20
- **Language**: TypeScript
- **Build**: [father](https://github.com/umijs/father) (Babel transformer, ESM output)
- **CLI framework**: [commander](https://github.com/tj/commander.js)
- **Testing**: Vitest
- **Linting**: ESLint + Prettier
- **Commits**: Commitlint (conventional commits) + Husky
- **Releases**: Changesets + GitHub Actions OIDC publish

## Project Structure

```
src/
├── cli.ts              # CLI entry point (commander setup)
├── index.ts            # Library entry point (public API exports)
├── types.ts            # Shared TypeScript types
├── commands/
│   ├── hello.ts        # Example command implementation
│   └── init.ts         # Init command (interactive config generation)
└── __tests__/
    └── unit/           # Unit tests (Vitest)
```

## Quick Start

```bash
# 1. Replace all {{ PLACEHOLDER }} values in package.json and src/cli.ts
# 2. Install dependencies
pnpm install

# 3. Development (watch mode)
pnpm dev

# 4. Build
pnpm build

# 5. Run tests
pnpm test:run

# 6. Link locally for manual testing
pnpm link:local
{{ PACKAGE_NAME }} hello --name You
```

## Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Watch mode build |
| `pnpm build` | Production build to `dist/esm/` |
| `pnpm test:run` | Run all tests once |
| `pnpm test:coverage` | Run tests with coverage report |
| `pnpm lint` | ESLint check |
| `pnpm format` | Prettier format |
| `pnpm changeset` | Create a changeset for release |

## Release Flow

1. `pnpm changeset` — describe the change
2. Commit and push to `main`
3. Merge the auto-generated "version packages" PR
4. CI publishes to npm via OIDC (no `NPM_TOKEN` needed — configure npm package provenance in your npm org settings)

## Placeholders to Replace

Search for `{{` in the project and replace all occurrences:

| Placeholder | Description |
|---|---|
| `{{ PACKAGE_NAME }}` | npm package name and CLI binary name |
| `{{ PACKAGE_DESCRIPTION }}` | Short description of the tool |
| `{{ GITHUB_REPO_URL }}` | Full GitHub repo URL (e.g. `https://github.com/org/repo`) |
| `{{ AUTHOR }}` | Author name and email |
