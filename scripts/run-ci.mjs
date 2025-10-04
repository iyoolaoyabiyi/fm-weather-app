#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const steps = [
  { name: 'Build', command: 'npm run build' },
  { name: 'Lint', command: 'npm run lint' },
  { name: 'Unit Tests', command: 'npm run test:unit:ci' },
  { name: 'Coverage Badge', command: 'npm run coverage:badge' },
  { name: 'End-to-End Tests', command: 'npm run test:e2e -- --run' },
  { name: 'Web Vitals', command: 'npm run test:web-vitals' },
  { name: 'Visual Regression', command: 'npm run test:visual' },
  { name: 'Bundle Budget', command: 'npm run test:bundle' },
]

const runStep = (step) => {
  const result = spawnSync(step.command, {
    shell: true,
    encoding: 'utf-8',
  })

  return {
    ...step,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    status: result.status ?? 1,
  }
}

const timestamp = new Date()
const dateString = timestamp.toISOString()
const reportDir = join(process.cwd(), 'reports')
const historyDir = join(reportDir, 'history')
mkdirSync(historyDir, { recursive: true })

const results = []
let exitCode = 0

for (const step of steps) {
  const result = runStep(step)
  results.push(result)
  if (result.status !== 0) {
    exitCode = result.status
    break
  }
}

const header = [`# Local CI Report`, `Generated: ${dateString}`, '']
const body = results.map((result) => {
  const lines = [
    `## ${result.name}`,
    `Command: \`${result.command}\``,
    `Status: ${result.status === 0 ? 'Passed' : 'Failed (exit ${result.status})'}`,
    '',
  ]

  if (result.stdout) {
    lines.push('### Output')
    lines.push('```')
    lines.push(result.stdout.trimEnd())
    lines.push('```')
    lines.push('')
  }

  if (result.stderr) {
    lines.push('### Errors')
    lines.push('```')
    lines.push(result.stderr.trimEnd())
    lines.push('```')
    lines.push('')
  }

  return lines.join('\n')
})

const reportContent = header.concat(body).join('\n')
const historyPath = join(historyDir, `${dateString.replace(/[:.]/g, '-')}.md`)
const latestPath = join(reportDir, 'latest.md')

writeFileSync(historyPath, reportContent)
writeFileSync(latestPath, reportContent)

console.log(`\nReport written to ${historyPath}\n`)
process.exit(exitCode)
