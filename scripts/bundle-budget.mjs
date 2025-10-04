#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs'
import { readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

const DIST_DIR = resolve('dist')
const ASSETS_DIR = join(DIST_DIR, 'assets')

const budgets = {
  perChunk: 80 * 1024, // 80 KB
  vendorChunk: 90 * 1024, // 90 KB for vendor bundle
  totalJs: 400 * 1024, // 400 KB overall JS
  initialJs: 180 * 1024, // rough limit for critical path
  totalCss: 50 * 1024, // initial CSS budget
}

if (!existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run `npm run build` before checking bundle budgets.')
  process.exit(1)
}

const getCompressedSize = (filePath) => gzipSync(readFileSync(filePath)).length

const formatKB = (bytes) => `${(bytes / 1024).toFixed(1)} KB`

const isJs = (file) => file.endsWith('.js')
const isCss = (file) => file.endsWith('.css')

const collectFiles = async () => {
  const files = []
  if (!existsSync(ASSETS_DIR)) {
    return files
  }
  const entries = await readdir(ASSETS_DIR)
  for (const entry of entries) {
    files.push({
      name: entry,
      path: join(ASSETS_DIR, entry),
    })
  }
  return files
}

const main = async () => {
  const files = await collectFiles()
  if (!files.length) {
    console.warn('No assets found in dist/assets')
    return
  }

  const results = files.map((file) => {
    const compressed = getCompressedSize(file.path)
    return {
      ...file,
      compressed,
    }
  })

  let failures = []

  const jsFiles = results.filter((file) => isJs(file.name))
  const cssFiles = results.filter((file) => isCss(file.name))

  const totalJs = jsFiles.reduce((sum, file) => sum + file.compressed, 0)
  const totalCss = cssFiles.reduce((sum, file) => sum + file.compressed, 0)

  if (totalJs > budgets.totalJs) {
    failures.push(`Total JS budget exceeded: ${formatKB(totalJs)} > ${formatKB(budgets.totalJs)}`)
  }

  if (totalCss > budgets.totalCss) {
    failures.push(
      `Total CSS budget exceeded: ${formatKB(totalCss)} > ${formatKB(budgets.totalCss)}`,
    )
  }

  const sortedJs = [...jsFiles].sort((a, b) => b.compressed - a.compressed)
  const criticalJs = sortedJs.slice(0, 3).reduce((sum, file) => sum + file.compressed, 0)

  if (criticalJs > budgets.initialJs) {
    failures.push(
      `Approximate initial JS (${sortedJs
        .slice(0, 3)
        .map((file) => file.name)
        .join(', ')}) exceeds budget: ${formatKB(criticalJs)} > ${formatKB(budgets.initialJs)}`,
    )
  }

  for (const file of jsFiles) {
    const limit = file.name.includes('vendor') ? budgets.vendorChunk : budgets.perChunk
    if (file.compressed > limit) {
      failures.push(
        `${file.name} exceeds chunk budget: ${formatKB(file.compressed)} > ${formatKB(limit)}`,
      )
    }
  }

  console.log('Bundle size (gzipped):')
  for (const file of results.sort((a, b) => b.compressed - a.compressed)) {
    console.log(`  ${file.name.padEnd(40)} ${formatKB(file.compressed)}`)
  }

  if (failures.length) {
    console.error('\nBudgets violated:')
    for (const failure of failures) {
      console.error(`  - ${failure}`)
    }
    process.exit(1)
  } else {
    console.log('\nAll bundle budgets satisfied.')
  }
}

main().catch((error) => {
  console.error('Failed to verify bundle budgets:', error)
  process.exit(1)
})
