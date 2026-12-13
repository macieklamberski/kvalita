import { describe, expect, it } from 'bun:test'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getFloor, verifyRelease } from './node-floor.mjs'

const createPackage = (manifest: Record<string, unknown>): string => {
  const cwd = mkdtempSync(join(tmpdir(), 'node-floor-'))
  writeFileSync(join(cwd, 'package.json'), JSON.stringify(manifest))

  return cwd
}

describe('getFloor', () => {
  it('should return the major of a lower bound', () => {
    const value = '>=22'
    const expected = 22

    expect(getFloor(value)).toBe(expected)
  })

  it('should return the lowest major across alternatives', () => {
    const value = '^18 || >=20'
    const expected = 18

    expect(getFloor(value)).toBe(expected)
  })

  it('should return 18 when the range is not set', () => {
    const expected = 18

    expect(getFloor(undefined)).toBe(expected)
  })
})

describe('verifyRelease', () => {
  it('should pass a release below a major without reading the package', () => {
    const value = {
      nextRelease: { type: 'minor', version: '4.1.0' },
      cwd: '/nonexistent',
    }
    const throwing = () => verifyRelease({}, value)

    expect(throwing).not.toThrow()
  })

  it('should pass a major release on the oldest supported Node', () => {
    const value = {
      nextRelease: { type: 'major', version: '3.0.0' },
      cwd: createPackage({ engines: { node: '>=22' } }),
    }
    const throwing = () => verifyRelease({}, value)

    expect(throwing).not.toThrow()
  })

  it('should fail a major release on a Node past end of life', () => {
    const value = {
      nextRelease: { type: 'major', version: '3.0.0' },
      cwd: createPackage({ engines: { node: '>=18' } }),
    }
    const throwing = () => verifyRelease({}, value)
    const expected = 'Raise engines.node to >=22 before releasing 3.0.0: it allows Node 18.'

    expect(throwing).toThrow(expected)
  })

  it('should fail a major release with no engines field', () => {
    const value = {
      nextRelease: { type: 'major', version: '3.0.0' },
      cwd: createPackage({}),
    }
    const throwing = () => verifyRelease({}, value)
    const expected = 'Raise engines.node to >=22 before releasing 3.0.0: it allows Node 18.'

    expect(throwing).toThrow(expected)
  })

  it('should pass a major release on the floor kvalita.nodeFloor names', () => {
    const value = {
      nextRelease: { type: 'major', version: '4.0.0' },
      cwd: createPackage({ engines: { node: '>=14' }, kvalita: { nodeFloor: 14 } }),
    }
    const throwing = () => verifyRelease({}, value)

    expect(throwing).not.toThrow()
  })

  it('should fail a major release below the floor kvalita.nodeFloor names', () => {
    const value = {
      nextRelease: { type: 'major', version: '4.0.0' },
      cwd: createPackage({ engines: { node: '>=12' }, kvalita: { nodeFloor: 14 } }),
    }
    const throwing = () => verifyRelease({}, value)
    const expected = 'Raise engines.node to >=14 before releasing 4.0.0: it allows Node 12.'

    expect(throwing).toThrow(expected)
  })
})
