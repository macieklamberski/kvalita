import { fileURLToPath } from 'node:url'

// A module, not JSON: the release notes writer takes its partials as render functions. Blanking the
// hash through the parser instead would hide the hash link too, but revert filtering matches commits
// by hash, so a commit and its revert would both stay in the notes.

// Links the pull request of a squash commit, whose subject ends in ` (#N)`, in place of its hash.
const commitPartial = (context, commit) => {
  const repositoryUrl = `${context.host}/${context.owner}/${context.repository}`
  const scope = commit.scope ? `**${commit.scope}:** ` : ''
  const subject = commit.subject || commit.header

  if (commit.pullRequest) {
    const pullRequestUrl = `${repositoryUrl}/pull/${commit.pullRequest}`

    return `${scope}${subject} ([#${commit.pullRequest}](${pullRequestUrl}))`
  }

  if (commit.hash) {
    const commitUrl = `${repositoryUrl}/commit/${commit.hash}`

    return `${scope}${subject} ([${commit.shortHash}](${commitUrl}))`
  }

  return `${scope}${subject}`
}

export default {
  branches: [
    '+([0-9])?(.{+([0-9]),x}).x',
    'main',
    { name: 'rc', channel: 'rc', prerelease: 'rc' },
    { name: 'beta', channel: 'beta', prerelease: 'beta' },
    { name: 'alpha', channel: 'alpha', prerelease: 'alpha' },
  ],
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        preset: 'conventionalcommits',
        releaseRules: [
          { breaking: true, release: 'major' },
          { type: 'perf', release: 'patch' },
        ],
      },
    ],
    [
      '@semantic-release/release-notes-generator',
      {
        preset: 'conventionalcommits',
        parserOpts: {
          headerPattern: '^(\\w*)(?:\\((.*)\\))?!?: (.*?)(?: \\(#(\\d+)\\))?$',
          breakingHeaderPattern: '^(\\w*)(?:\\((.*)\\))?!: (.*?)(?: \\(#(\\d+)\\))?$',
          headerCorrespondence: ['type', 'scope', 'subject', 'pullRequest'],
        },
        writerOpts: { commitPartial },
      },
    ],
    fileURLToPath(new URL('./deprecations/deprecations.mjs', import.meta.url)),
    fileURLToPath(new URL('./node-floor/node-floor.mjs', import.meta.url)),
    ['@semantic-release/npm', { provenance: true }],
    '@semantic-release/github',
  ],
}
