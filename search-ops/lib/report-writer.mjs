/**
 * Timestamped Markdown & JSON report writer for search-ops/reports/.
 */
import fs from 'node:fs'
import path from 'node:path'
import { REPORTS_DIR } from '../config.mjs'

export function timestampSlug(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '-',
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('')
}

export function writeReport(prefix, { jsonData, markdown }) {
  fs.mkdirSync(REPORTS_DIR, { recursive: true })
  const stamp = timestampSlug()
  const result = {}

  if (jsonData !== undefined) {
    const jsonPath = path.join(REPORTS_DIR, `${prefix}-${stamp}.json`)
    const latestJsonPath = path.join(REPORTS_DIR, `latest-${prefix}.json`)
    const serialized = JSON.stringify(jsonData, null, 2)
    fs.writeFileSync(jsonPath, serialized, 'utf8')
    fs.writeFileSync(latestJsonPath, serialized, 'utf8')
    result.jsonPath = jsonPath
    result.latestJsonPath = latestJsonPath
  }

  if (markdown !== undefined) {
    const mdPath = path.join(REPORTS_DIR, `${prefix}-${stamp}.md`)
    const latestMdPath = path.join(REPORTS_DIR, `latest-${prefix}.md`)
    fs.writeFileSync(mdPath, markdown, 'utf8')
    fs.writeFileSync(latestMdPath, markdown, 'utf8')
    result.mdPath = mdPath
    result.latestMdPath = latestMdPath
  }

  return result
}

export function formatPct(num) {
  if (num === null || num === undefined || Number.isNaN(num)) return 'n/a'
  return `${(Number(num) * 100).toFixed(1)}%`
}

export function formatNum(num, decimals = 0) {
  if (num === null || num === undefined || Number.isNaN(num)) return 'n/a'
  return Number(num).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}
