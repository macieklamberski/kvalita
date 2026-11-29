import { describe, expect, it } from 'bun:test'
import { generateNotes } from '@semantic-release/release-notes-generator'
import config from './semantic-release.json' with { type: 'json' }

const [, pluginConfig] = config.plugins.find((plugin) => {
  return plugin[0] === '@semantic-release/release-notes-generator'
}) as [string, object]

const generateEntry = async (message: string): Promise<string | undefined> => {
  const notes: string = await generateNotes(pluginConfig, {
    commits: [{ hash: '0308ff69622fa8053574f823cf6276b13b184aa5', message }],
    lastRelease: { gitTag: 'v1.0.0' },
    nextRelease: { gitTag: 'v1.1.0', version: '1.1.0' },
    options: { repositoryUrl: 'https://github.com/example/repo.git' },
    cwd: import.meta.dirname,
  })

  return notes.split('\n').find((line) => line.startsWith('* '))
}

describe('release notes', () => {
  it('should link the pull request and drop the hash of a squash commit', async () => {
    const value = 'feat: Add a helper (#104)'
    const expected = '* Add a helper ([#104](https://github.com/example/repo/pull/104))'

    expect(await generateEntry(value)).toBe(expected)
  })

  it('should keep the scope of a squash commit', async () => {
    const value = 'fix(api): Read the token once (#105)'
    const expected =
      '* **api:** Read the token once ([#105](https://github.com/example/repo/pull/105))'

    expect(await generateEntry(value)).toBe(expected)
  })

  it('should link the hash of a direct commit', async () => {
    const value = 'fix: Read the token once'
    const expected =
      '* Read the token once ([0308ff6](https://github.com/example/repo/commit/0308ff69622fa8053574f823cf6276b13b184aa5))'

    expect(await generateEntry(value)).toBe(expected)
  })

  it('should keep the hash when a pull request number does not end the subject', async () => {
    const value = 'fix: Restore the check from #98'
    const expected =
      '* Restore the check from [#98](https://github.com/example/repo/issues/98) ([0308ff6](https://github.com/example/repo/commit/0308ff69622fa8053574f823cf6276b13b184aa5))'

    expect(await generateEntry(value)).toBe(expected)
  })
})
