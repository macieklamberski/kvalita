import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const removalRegex = /Removed in (\d+)\.0\.0\./g
const sourceRegex = /\.[cm]?[jt]sx?$/
const majorTagRegex = /refs\/tags\/v(\d+)\.\d+\.\d+$/

// Every deprecation note whose promised removal falls in the given major or an earlier one.
export const findDueRemovals = (files, major) => {
  const due = []

  for (const file of files) {
    const lines = file.text.split('\n')

    for (let index = 0; index < lines.length; index++) {
      for (const match of lines[index].matchAll(removalRegex)) {
        if (Number(match[1]) <= major) {
          due.push(`${file.path}:${index + 1}: ${lines[index].trim()}`)
        }
      }
    }
  }

  return due
}

// The highest major among the version tags, or undefined before the first release.
export const findReleasedMajor = (tags) => {
  let major

  for (const tag of tags) {
    const match = majorTagRegex.exec(tag)

    if (match && (major === undefined || Number(match[1]) > major)) {
      major = Number(match[1])
    }
  }

  return major
}

const readSources = (cwd) => {
  const paths = execFileSync('git', ['ls-files', 'src'], { cwd, encoding: 'utf8' }).split('\n')

  return paths
    .filter((path) => sourceRegex.test(path))
    .map((path) => ({ path, text: readFileSync(join(cwd, path), 'utf8') }))
}

// A semantic-release step: a major release fails while a note still promises removal in it.
export const verifyRelease = (_pluginConfig, context) => {
  const { nextRelease, cwd } = context

  if (nextRelease.type !== 'major') {
    return
  }

  const due = findDueRemovals(readSources(cwd), Number.parseInt(nextRelease.version, 10))

  if (due.length) {
    throw new Error(
      `Remove these deprecations before releasing ${nextRelease.version}:\n${due.join('\n')}`,
    )
  }
}

// The lint step: a note promising removal in a major that already shipped is overdue.
const run = () => {
  const cwd = process.cwd()
  const tags = execFileSync('git', ['ls-remote', '--tags', '--refs', 'origin'], {
    cwd,
    encoding: 'utf8',
  }).split('\n')
  const major = findReleasedMajor(tags)

  if (major === undefined) {
    return
  }

  const due = findDueRemovals(readSources(cwd), major)

  for (const line of due) {
    console.error(`${line} is overdue: ${major}.0.0 already shipped`)
  }

  if (due.length) {
    process.exitCode = 1
  }
}

if (import.meta.main) {
  run()
}
