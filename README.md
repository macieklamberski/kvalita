# Kvalita

[![npm version](https://img.shields.io/npm/v/kvalita.svg)](https://www.npmjs.com/package/kvalita)
[![license](https://img.shields.io/npm/l/kvalita.svg)](https://github.com/macieklamberski/kvalita/blob/main/LICENSE)

Shared linter configurations for TypeScript projects.

Kvalita provides reusable, opinionated configurations for maintaining consistent code quality across TypeScript projects.

## Installation

```bash
bun add -d kvalita
```

This will automatically install all required dependencies.

> [!NOTE]
> All tools are installed together for simplicity, even if you only use some of the configurations. This ensures all CLIs and configs work correctly and avoids resolution issues.

## Usage

### [Biome](https://github.com/biomejs/biome) Configuration

Create a `biome.json` file in your project root:

```json
{
  "extends": ["kvalita/biome"]
}
```

On top of Biome's recommended rules, the config turns on more built-in rules and runs GritQL plugins, some only in `*.test.ts` files. All of it lives in [`configs/biome`](configs/biome): `shared.json` lists the rules, each `.grit` file in `plugins/` is one plugin with its message, and `fixtures/` shows what each plugin flags. Rules waiting for the projects to be swept clean of them sit in `upcoming.json`, which no config extends.

The plugins load from `node_modules/kvalita`, so the config expects kvalita installed at the project root.

A project adds the configs that fit it after `kvalita/biome`:

- `kvalita/biome-trousse` for a project that depends on [trousse](https://github.com/macieklamberski/trousse).
- `kvalita/biome-library` for a published library, which declares its exports' return types and never logs or exits.
- `kvalita/biome-react` for a React app's components.
- `kvalita/biome-drizzle` for a project that queries through Drizzle.
- `kvalita/biome-locales` for a project that keeps its error messages under `errors` in `src/locales.json`. It reports at info level for now, so it never fails a run.
- `kvalita/biome-url-hooks` for a feed package that reads every url through trousse's `composeUrlHooks`. It flags a direct `repairUrl`, `resolveUrl`, `parseUrl` or `isHttpUrl` call and a cast to `ResolvedUrl`, `RepairedUrl`, `MatchedUrl` or `BuiltUrl`, alone, in a union or in `Nullish`. It also flags a `toBuiltUrl` call whose argument reads markup or a query: `getAttribute`, `dataset`, `textContent`, `innerHTML`, `nodeValue`, an element's `href` or `src`, trousse's query and fragment readers, and `searchParams.get`. Any other `href` or `src` passed to `toBuiltUrl` reports at info severity, which Biome prints and `--error-on-warnings` does not fail. It flags every `composeUrlHooks` call too, since a composition anywhere else runs trousse's defaults and skips the caller's hooks. `parseResolvedUrl` passes everywhere. The package composes its hooks in one file, `src/urlHooks.ts`, which the rules recognise by its path: there `composeUrlHooks`, the direct helper calls and the casts to `ResolvedUrl`, `RepairedUrl` and `MatchedUrl` pass, while a re-export of trousse's helpers and a cast to `BuiltUrl` are still flagged. A direct parse elsewhere that reads a url as the server sent it, such as a response or `Location` url, keeps a `biome-ignore lint/plugin/noUrlHookBypass` above its line with the reason, never a `biome-ignore-all`, so a new direct parse in the file is still flagged.

```json
{
  "extends": ["kvalita/biome", "kvalita/biome-trousse", "kvalita/biome-library"]
}
```

### [Commitlint](https://github.com/conventional-changelog/commitlint) Configuration

Create a `commitlint.json` file in your project root:

```json
{
  "extends": ["./node_modules/kvalita/configs/commitlint.json"]
}
```

The config allows a single-line message only, with no body or footer. A `!` before the colon marks a breaking change and releases a major. A `BREAKING CHANGE:` footer is a footer, so it is rejected, and the `!` is the only way to mark a break.

On a pull request, `shared-lint` also lints the title with the suffix ` (#N)` appended, since that is the subject of the squash commit. It prints the release the title implies beside the strongest one among the commits, warns when they differ, and fails when a commit is breaking and the title is not.

### [Semantic Release](https://github.com/semantic-release/semantic-release) Configuration

Use the `--extends` flag in your CI workflow:

```yaml
- name: Release
  run: bunx semantic-release --extends kvalita/semantic-release
```

This configuration includes:
- Branches: `main`, `rc` (prerelease), `beta` (prerelease), `alpha` (prerelease), and maintenance branches named `N.x` or `N.N.x`, which publish to the `release-N.x` dist-tag
- `conventionalcommits` preset, with a release-note entry linking its pull request in place of the commit when the subject ends in ` (#N)`
- [npm provenance](https://docs.npmjs.com/generating-provenance-statements) (requires `id-token: write` permission)
- A major release fails while a source file under `src/` still has a note reading `Removed in N.0.0.` for that major. `shared-lint` fails the same note once a `vN` tag exists.
- A major release fails while `engines.node` allows a Node.js major older than the oldest one still supported, 22 until April 2027. A package that keeps an older floor names it in `package.json`, as `"kvalita": { "nodeFloor": 14 }`.

### [Lefthook](https://github.com/evilmartians/lefthook) Configuration

Create a `lefthook.json` file in your project root and extend the hooks you need:

```json
{
  "extends": [
    "node_modules/kvalita/configs/lefthook-biome.json",
    "node_modules/kvalita/configs/lefthook-typescript.json",
    "node_modules/kvalita/configs/lefthook-commitlint.json"
  ]
}
```

**Available hooks:**
- `lefthook-biome.json` - Lints and formats staged files with Biome (pre-commit)
- `lefthook-typescript.json` - Type checks TypeScript files (pre-commit)
- `lefthook-commitlint.json` - Validates commit messages (commit-msg)

### Shared Workflows

Call them instead of copying the job into every repo. `secrets: inherit` passes `CODECOV_TOKEN` and `NPM_TOKEN` through.

```yaml
# .github/workflows/test.yml
name: Test
on:
  push:
    branches: [main, alpha, beta, rc]
  pull_request:
jobs:
  test:
    uses: macieklamberski/kvalita/.github/workflows/shared-test.yml@main
    secrets: inherit
```

```yaml
# .github/workflows/release.yml
name: Release
on:
  workflow_dispatch:
    inputs:
      branch:
        description: Branch to release
        required: true
        default: main
        type: choice
        options: [main, rc, beta, alpha]
jobs:
  release:
    uses: macieklamberski/kvalita/.github/workflows/shared-release.yml@main
    with:
      branch: ${{ inputs.branch }}
      build: true
    secrets: inherit
```

`shared-release` takes `branch`, `build`, `config` and `bun-version`; `shared-test` takes `bun-version`, `ref`, `parallel` and `timeout`. Every one has a default, so a repo on the common setup passes nothing. Start the release from the branch it releases, and pass that branch as `branch`. npm's provenance names the branch the run started on, so a run started on `main` can't publish another branch. Pass the same branch as `ref` to any gate job, such as `shared-test`, so the gates check the code being released. `shared-test` runs the test files in parallel worker processes, each file in a fresh global, which needs Bun 1.4.5 or later. Pass `parallel: false` for a suite whose files only pass in one process. `timeout` is how many milliseconds a single test may run before bun fails it, 15000 by default, three times bun's own 5 seconds, since a hosted runner takes several times as long as a laptop. A test that guards against a slowdown leans on this timeout instead of timing itself.

`shared-package` checks the package the way a consumer gets it. It builds the package, installs it into an empty project with `npm install --install-links`, so only the published files land there, and loads every entry point in `exports`: through `import`, and through `require()` where a `require` condition exists. It does that on every even Node.js major from the floor in `engines.node`, or 18 when it isn't set, up to the latest release. On the latest one, it also turns off syntax detection and `require()` of ESM files, which older versions don't have. Optional peers get installed too, since an entry point built on one needs it.

A second job checks the same entry points the way TypeScript and bundler users reach them. It type-checks them from an ESM and a CommonJS project under each module resolution (`node10`, `node16`, `nodenext` and `bundler`) with `strict` and `skipLibCheck: false`, and fails only on errors in the package's own types. It also bundles them with Vite as a server build. With `browser: true`, it bundles them for the browser as well. Every setup only imports what the package claims: CommonJS files only use entry points with a `require` condition, and `node10` only checks the root entry, when the package has a top-level `types`.

With `size-budget`, it also bundles one import for the browser, minified, prints its gzipped size and fails when it is above the budget. The value names the entry point, the exports and the budget in bytes, `unimatter/defaults defaultEmbedRenderHints 8000`, with several exports joined by commas.

It takes `ref`, `bun-version`, `browser` and `size-budget`:

```yaml
# .github/workflows/package.yml
name: Package
on:
  push:
    branches: [main, alpha, beta, rc]
  pull_request:
  workflow_call:
    inputs:
      ref:
        type: string
        default: ''
jobs:
  package:
    uses: macieklamberski/kvalita/.github/workflows/shared-package.yml@main
    with:
      ref: ${{ inputs.ref }}
```

The `workflow_call` trigger lets the release workflow run it as a gate with `ref: ${{ inputs.branch }}`, next to `shared-test`.

### Dependabot Configuration

Dependabot can't share a config between repos, so kvalita generates each repo's `.github/dependabot.yml` from the files it tracks:

```bash
bun node_modules/kvalita/configs/dependabot/dependabot.ts --write
```

Every repo gets `bun` and `github-actions`. `docker-compose` and `docker` are added when the repo has a compose file or a Dockerfile, and they cover every directory through `/**/*`, so a new Docker directory needs no regeneration. All entries share one group that runs weekly and waits 7 days after a release, so each repo gets one PR a week with every update in it, majors included.

`shared-lint` runs the same script without `--write` and fails when the committed config differs.

### Ignore File Templates

Copy the templates into your project root, then add whatever the project itself produces:

```bash
cp node_modules/kvalita/configs/gitignore .gitignore
cp node_modules/kvalita/configs/dockerignore .dockerignore
```

The Docker entries carry a `**/` prefix because Docker matches from the build context root, not at any depth like git. `**` also matches zero directories, so the one spelling works in a flat project and a monorepo alike.
