import { describe, expect, it } from 'bun:test'
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import * as trousse from 'trousse'

const configsDir = import.meta.dir
const pluginsDir = join(configsDir, 'plugins')
const root = join(configsDir, '../..')
const biome = join(root, 'node_modules/.bin/biome')
const gritRegex = /\.grit$/
const markerRegex = /\/\/ (flag|info)$/
const shadowNameRegex = /^ {4}`(\w+)`,?$/gm

const byName = (left: string | undefined, right: string | undefined): number => {
  return (left ?? '').localeCompare(right ?? '')
}

type Diagnostic = {
  severity: string
  location: {
    start: {
      line: number
    }
  }
}

const plugins = readdirSync(pluginsDir)
  .filter((name) => gritRegex.test(name))
  .map((name) => name.replace(gritRegex, ''))
// Every plugin ships in exactly one config: the shared one with its overrides, an opt-in one for
// a kind of project, or upcoming, which holds rules until the projects are swept clean of them.
const configs = [
  'shared.json',
  'trousse.json',
  'library.json',
  'react.json',
  'drizzle.json',
  'locales.json',
  'url-hooks.json',
  'upcoming.json',
]

type Config = {
  plugins: Array<string>
  overrides?: Array<{ plugins?: Array<string> }>
}

const readRegistered = (config: string): Array<string | undefined> => {
  const source = readFileSync(join(configsDir, config), 'utf8')
  const parsed = JSON.parse(source) as Config
  const overridePaths = (parsed.overrides ?? []).flatMap((override) => override.plugins ?? [])
  const paths = [...parsed.plugins, ...overridePaths]

  return paths.map((path) => path.split('/').at(-1)?.replace(gritRegex, ''))
}

const registered = configs.flatMap(readRegistered)

// One plugin at a time, through a config of its own, so a fixture line is attributed to the
// plugin under test and not to a neighbour that happens to match it too.
// A plugin for JSX keeps its fixture in a .tsx file.
const readFixturePath = (plugin: string): string => {
  const tsxPath = `configs/biome/fixtures/${plugin}.tsx`

  return existsSync(join(root, tsxPath)) ? tsxPath : `configs/biome/fixtures/${plugin}.ts`
}

// A url hooks plugin keeps a second fixture at src/urlHooks.ts, the one file that composes the
// hooks, which the plugin reads by its path.
const readModulePath = (plugin: string): string => {
  return `configs/biome/fixtures/${plugin}/src/urlHooks.ts`
}

const runPlugin = (
  plugin: string,
  flags: Array<string>,
  path = readFixturePath(plugin),
): string => {
  const prefix = join(tmpdir(), 'kvalita-plugin-')
  const configDir = mkdtempSync(prefix)
  const config = {
    plugins: [join(pluginsDir, `${plugin}.grit`)],
    linter: { rules: { recommended: false } },
    formatter: { enabled: false },
  }

  writeFileSync(join(configDir, 'biome.json'), JSON.stringify(config))

  const command = [
    biome,
    'lint',
    `--config-path=${configDir}`,
    '--only=plugin',
    '--max-diagnostics=none',
    ...flags,
    path,
  ]
  const result = Bun.spawnSync(command, { cwd: root, stdout: 'pipe', stderr: 'pipe' })

  return `${result.stdout}${result.stderr}`
}

// A reported line reads as its number and severity, so a line reported at two severities fails.
const lintFixture = (plugin: string, path = readFixturePath(plugin)): Array<string> => {
  const printed = runPlugin(plugin, ['--reporter=json'], path)
  const json = printed.split('\n').find((line) => line.startsWith('{'))

  if (!json) {
    throw new Error(`Biome reported no diagnostics for ${plugin}:\n${printed}`)
  }

  const { diagnostics } = JSON.parse(json) as { diagnostics: Array<Diagnostic> }
  const lines = diagnostics.map((diagnostic) => {
    return `${diagnostic.location.start.line} ${diagnostic.severity}`
  })

  return [...new Set(lines)].toSorted(byName)
}

const severities: Record<string, string> = {
  flag: 'error',
  info: 'info',
}

const readFlaggedLines = (plugin: string, path = readFixturePath(plugin)): Array<string> => {
  const source = readFileSync(join(root, path), 'utf8')
  const flagged: Array<string> = []

  for (const [index, line] of source.split('\n').entries()) {
    const marker = markerRegex.exec(line)?.[1]

    if (marker) {
      flagged.push(`${index + 1} ${severities[marker]}`)
    }
  }

  return flagged.toSorted(byName)
}

describe('configs', () => {
  it('should register every plugin in the folder once and nothing else', () => {
    expect(registered.toSorted(byName)).toEqual(plugins.toSorted(byName))
  })
})

// The locale helpers t and tx are left out of noTrousseNameShadow, since a one-letter name says
// nothing about the job it does.
const unshadowed = ['t', 'tx']

describe('noTrousseNameShadow', () => {
  it('should list every runtime export of trousse', () => {
    const source = readFileSync(join(pluginsDir, 'noTrousseNameShadow.grit'), 'utf8')
    const listed = [...source.matchAll(shadowNameRegex)].map((found) => found[1])
    const exported = Object.keys(trousse).filter((name) => !unshadowed.includes(name))

    expect(listed.toSorted(byName)).toEqual(exported.toSorted(byName))
  })
})

describe.each(plugins)('%s', (plugin) => {
  it('should flag the marked fixture lines and no others', () => {
    const flagged = readFlaggedLines(plugin)

    expect(flagged.length).toBeGreaterThan(0)
    expect(lintFixture(plugin)).toEqual(flagged)
  })

  // A pattern that reads a variable its matched arm never bound logs a line per node it visits,
  // which Biome prints only with --verbose and counts as an info in every project.
  it('should log nothing on its fixture', () => {
    expect(runPlugin(plugin, ['--verbose'])).not.toContain(' logged: ')
  })
})

const modulePlugins = plugins.filter((plugin) => existsSync(join(root, readModulePath(plugin))))

describe.each(modulePlugins)('%s in src/urlHooks.ts', (plugin) => {
  it('should flag only the marked module lines', () => {
    const path = readModulePath(plugin)

    expect(lintFixture(plugin, path)).toEqual(readFlaggedLines(plugin, path))
  })
})
