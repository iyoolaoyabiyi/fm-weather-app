#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const COVERAGE_PATH = join(ROOT, 'coverage', 'unit', 'lcov.info')
const LIGHTHOUSE_PATH = join(ROOT, 'lighthouse', 'report.report.json')
const BADGE_DIR = join(ROOT, 'docs', 'badges')

const formatPercent = (ratio) => {
  if (ratio === null || Number.isNaN(ratio)) return 'pending'
  return `${(ratio * 100).toFixed(1).replace(/\.0$/, '')}%`
}

const coverageColour = (ratio) => {
  if (ratio === null || Number.isNaN(ratio)) return '#9e9e9e'
  if (ratio >= 0.9) return '#2e7d32'
  if (ratio >= 0.75) return '#fbc02d'
  if (ratio >= 0.6) return '#fb8c00'
  return '#c62828'
}

const scoreColour = (ratio) => {
  if (ratio === null || Number.isNaN(ratio)) return '#9e9e9e'
  if (ratio >= 0.9) return '#4caf50'
  if (ratio >= 0.8) return '#8bc34a'
  if (ratio >= 0.7) return '#ffc107'
  if (ratio >= 0.6) return '#ff9800'
  return '#f44336'
}

const estimateWidth = (text) => 6 * text.length + 20

const buildBadge = (label, message, colour) => {
  const labelWidth = estimateWidth(label)
  const messageWidth = estimateWidth(message)
  const totalWidth = labelWidth + messageWidth
  const labelTextX = labelWidth / 2
  const messageTextX = labelWidth + messageWidth / 2

  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="20" role="img" aria-label="${label}: ${message}">` +
    `<linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".1" stop-color="#aaa" stop-opacity=".1"/><stop offset=".9" stop-opacity=".3"/><stop offset="1" stop-opacity=".5"/></linearGradient>` +
    `<mask id="m"><rect width="${totalWidth}" height="20" rx="3" fill="#fff"/></mask>` +
    `<g mask="url(#m)">` +
    `<rect width="${labelWidth}" height="20" fill="#555"/>` +
    `<rect x="${labelWidth}" width="${messageWidth}" height="20" fill="${colour}"/>` +
    `<rect width="${totalWidth}" height="20" fill="url(#s)"/>` +
    `</g>` +
    `<g fill="#fff" text-anchor="middle" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11">` +
    `<text x="${labelTextX}" y="15" fill="#010101" fill-opacity=".3">${label}</text>` +
    `<text x="${labelTextX}" y="14">${label}</text>` +
    `<text x="${messageTextX}" y="15" fill="#010101" fill-opacity=".3">${message}</text>` +
    `<text x="${messageTextX}" y="14">${message}</text>` +
    `</g>` +
    `</svg>\n`
}

const writeBadge = (filename, label, message, colour) => {
  const svg = buildBadge(label, message, colour)
  const path = join(BADGE_DIR, filename)
  writeFileSync(path, svg)
  console.log(`Badge updated: ${path}`)
}

const coverageFromLcov = () => {
  if (!existsSync(COVERAGE_PATH)) return null
  try {
    const lcov = readFileSync(COVERAGE_PATH, 'utf-8')
    let covered = 0
    let total = 0

    for (const line of lcov.split('\n')) {
      if (line.startsWith('LF:')) total += Number.parseInt(line.slice(3), 10) || 0
      else if (line.startsWith('LH:')) covered += Number.parseInt(line.slice(3), 10) || 0
    }

    if (total === 0) return null
    return covered / total
  } catch (error) {
    console.warn('Unable to read LCOV file:', error)
    return null
  }
}

const readLighthouseScores = () => {
  if (!existsSync(LIGHTHOUSE_PATH)) return null
  try {
    const json = JSON.parse(readFileSync(LIGHTHOUSE_PATH, 'utf-8'))
    if (!json.categories) return null
    return {
      performance: json.categories.performance?.score ?? null,
      accessibility: json.categories.accessibility?.score ?? null,
      bestPractices: json.categories['best-practices']?.score ?? null,
      seo: json.categories.seo?.score ?? null,
    }
  } catch (error) {
    console.warn('Unable to read Lighthouse report:', error)
    return null
  }
}

mkdirSync(BADGE_DIR, { recursive: true })

const coverageRatio = coverageFromLcov()
writeBadge('coverage.svg', 'coverage', formatPercent(coverageRatio), coverageColour(coverageRatio))

const lighthouseScores = readLighthouseScores()
if (lighthouseScores) {
  writeBadge('lighthouse-performance.svg', 'performance', formatPercent(lighthouseScores.performance), scoreColour(lighthouseScores.performance))
  writeBadge('lighthouse-accessibility.svg', 'accessibility', formatPercent(lighthouseScores.accessibility), scoreColour(lighthouseScores.accessibility))
  writeBadge('lighthouse-best-practices.svg', 'best practices', formatPercent(lighthouseScores.bestPractices), scoreColour(lighthouseScores.bestPractices))
  writeBadge('lighthouse-seo.svg', 'seo', formatPercent(lighthouseScores.seo), scoreColour(lighthouseScores.seo))
} else {
  console.log('No Lighthouse metrics found; skipping Lighthouse badges.')
}
