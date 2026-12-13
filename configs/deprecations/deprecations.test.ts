import { describe, expect, it } from 'bun:test'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { findDueRemovals, findReleasedMajor, verifyRelease } from './deprecations.mjs'

const note = '/** @deprecated Use `trimArray` instead. Removed in 5.0.0. */'

describe('findDueRemovals', () => {
  it('should list a note promising removal in the given major', () => {
    const value = [
      { path: 'src/deprecated.ts', text: `\n${note}\nexport const omitEmpty = trimArray` },
    ]
    const expected = [`src/deprecated.ts:2: ${note}`]

    expect(findDueRemovals(value, 5)).toEqual(expected)
  })

  it('should list a note promising removal in an earlier major', () => {
    const value = [{ path: 'src/deprecated.ts', text: note }]
    const expected = [`src/deprecated.ts:1: ${note}`]

    expect(findDueRemovals(value, 6)).toEqual(expected)
  })

  it('should pass a note promising removal in a later major', () => {
    const value = [{ path: 'src/deprecated.ts', text: note }]

    expect(findDueRemovals(value, 4)).toHaveLength(0)
  })

  it('should pass a file with no removal note', () => {
    const value = [{ path: 'src/arrays.ts', text: 'export const trimArray = () => {}' }]

    expect(findDueRemovals(value, 5)).toHaveLength(0)
  })
})

describe('findReleasedMajor', () => {
  it('should return the highest major among the version tags', () => {
    const value = [
      'a1b2c3\trefs/tags/v3.0.0',
      'd4e5f6\trefs/tags/v4.0.2',
      'a7b8c9\trefs/tags/v4.1.0-rc.1',
      'b1c2d3\trefs/tags/v10.2.0',
    ]
    const expected = 10

    expect(findReleasedMajor(value)).toBe(expected)
  })

  it('should return undefined before the first release', () => {
    const value = ['']

    expect(findReleasedMajor(value)).toBeUndefined()
  })
})

describe('verifyRelease', () => {
  it('should pass a release below a major without reading the sources', () => {
    const value = {
      nextRelease: { type: 'minor', version: '4.1.0' },
      cwd: '/nonexistent',
    }
    const throwing = () => verifyRelease({}, value)

    expect(throwing).not.toThrow()
  })

  it('should fail a major release while a note promises removal in it', () => {
    const cwd = mkdtempSync(join(tmpdir(), 'deprecations-'))
    mkdirSync(join(cwd, 'src'))
    writeFileSync(join(cwd, 'src/deprecated.ts'), note)
    execFileSync('git', ['init', '--quiet'], { cwd })
    execFileSync('git', ['add', 'src'], { cwd })
    const value = {
      nextRelease: { type: 'major', version: '5.0.0' },
      cwd,
    }
    const throwing = () => verifyRelease({}, value)

    expect(throwing).toThrow(`src/deprecated.ts:1: ${note}`)
  })
})
