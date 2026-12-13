import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The oldest Node.js major still supported. Node 22 reaches end of life in April 2027.
// See: https://github.com/nodejs/release#release-schedule.
export const supportedFloor = 22

const defaultFloor = 18
const majorRegex = /\d+/

// The lowest major any alternative of the range allows, so `^18 || >=20` starts at 18.
export const getFloor = (range) => {
  if (!range) {
    return defaultFloor
  }

  const majors = range.split('||').map((alternative) => Number(majorRegex.exec(alternative)?.[0]))

  return Math.min(...majors.filter((major) => !Number.isNaN(major)))
}

// A semantic-release step: a major release fails while engines.node allows a Node older than the
// oldest one still supported. A package that keeps an older floor names it in kvalita.nodeFloor.
export const verifyRelease = (_pluginConfig, context) => {
  const { nextRelease, cwd } = context

  if (nextRelease.type !== 'major') {
    return
  }

  const manifest = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
  const floor = getFloor(manifest.engines?.node)
  const allowedFloor = manifest.kvalita?.nodeFloor ?? supportedFloor

  if (floor < allowedFloor) {
    throw new Error(
      `Raise engines.node to >=${allowedFloor} before releasing ${nextRelease.version}: it allows Node ${floor}. Set kvalita.nodeFloor in package.json to keep an older floor.`,
    )
  }
}
