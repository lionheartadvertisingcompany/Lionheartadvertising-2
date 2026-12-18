'use client'

import { useState } from 'react'
import Link from 'next/link'

interface BotStatus {
  name: string
  owner: string
  status: 'allowed-explicit' | 'allowed-default' | 'blocked'
}

interface CheckerResult {
  url: string
  hostname: string
  score: number
  grade: string
  responseTimeMs: number
  https: boolean
  llms: {
    present: boolean
    validMarkdown: boolean
    isPluginDump: boolean
    bytes: number
    linkCount: number
    preview: string
    fullPresent: boolean
    fullBytes: number
  }
  robots: {
    present: boolean
    allowedBotsCount: number
    explicitBotsCount: number
    totalBots: number
    bots: BotStatus[]
  }
  schema: {
    blockCount: number
    parseErrors: number
    types: string[]
    sameAsCount: number
    checks: {
      organizationOrLocalBusiness: boolean
      personAuthor: boolean
      faqPage: boolean
      serviceOrOffer: boolean
      speakable: boolean
      breadcrumb: boolean
      imageObject: boolean
      sameAs: boolean
    }
  }
  page: {
    title: string
    titleLen: number
    metaDescription: string
    metaDescLen: number
    canonical: string
    h1Count: number
    wordCount: number
    htmlKb: number
    textHtmlRatio: number
    hasTelLink: boolean
    hasSitemap: boolean
  }
  starterLlmsTxt: string
}

const SCHEMA_CHECK_LABELS: { key: keyof CheckerResult['schema']['checks']; label: string; impact: string }[] = [
  { key: 'organizationOrLocalBusiness', label: 'Organization / LocalBusiness', impact: 'Core business entity & NAP' },
  { key: 'personAuthor', label: 'Person / Founder Author', impact: 'Named E-E-A-T accountability' },
  { key: 'faqPage', label: 'FAQPage Q&A Graph', impact: 'Direct answer extraction' },
  { key: 'serviceOrOffer', label: 'Service / Offer Nodes', impact: 'Explicit service & pricing match' },
  { key: 'speakable', label: 'SpeakableSpecification', impact: 'Voice & AI readout selectors' },
  { key: 'breadcrumb', label: 'BreadcrumbList', impact: 'Clean URL hierarchy' },
  { key: 'imageObject', label: 'ImageObject Metadata', impact: 'Verified visual attribution' },
  { key: 'sameAs', label: 'sameAs Entity Links', impact: 'Cross-web corroboration' },
]

export function LlmsSchemaChecker() {
  const [urlInput, setUrlInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<CheckerResult | null>(null)
  const [copiedStarter, setCopiedStarter] = useState(false)

  async function runCheck(targetUrl?: string) {
    const query = (targetUrl ?? urlInput).trim()
    if (!query) {
      setError('Enter any public domain (for example, yourcompany.com or lionheartadvertising.com).')
      return
    }
    if (targetUrl) setUrlInput(targetUrl)
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/llms-schema-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: query }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Unable to inspect that URL right now.')
        setResult(null)
      } else {
        setResult(data)
      }
    } catch {
      setError('Network error while running live inspection. Please try again.')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  async function copyStarter() {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result.starterLlmsTxt)
      setCopiedStarter(true)
      setTimeout(() => setCopiedStarter(false), 2500)
    } catch {
      setCopiedStarter(false)
    }
  }

  function downloadStarter() {
    if (!result) return
    const blob = new Blob([result.starterLlmsTxt], { type: 'text/plain;charset=utf-8' })
    const href = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = href
    a.download = 'llms.txt'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(href)
  }

  return (
    <div className="rounded-2xl border border-[#071a2f]/15 bg-white p-5 shadow-sm sm:p-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
        LIVE PUBLIC UTILITY · ZERO LOGIN OR EMAIL GATE
      </p>
      <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
        Inspect Any Website’s AI Search &amp; Schema Readiness
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#1c3145] sm:text-base">
        Enter any public domain to inspect live <code>/llms.txt</code>, <code>/llms-full.txt</code>, all 7 AI bot rules in <code>/robots.txt</code>, JSON-LD E-E-A-T entities, and HTML efficiency, then generate a custom starter <code>llms.txt</code> file.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          runCheck()
        }}
        className="mt-6 flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="llms-checker-url" className="sr-only">
          Website domain or URL to inspect
        </label>
        <input
          id="llms-checker-url"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="https://yourbusiness.com"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          className="h-12 min-h-12 w-full shrink-0 sm:flex-1 rounded-lg border-2 border-[#071a2f]/25 bg-[#faf8f4] px-4 text-base text-[#071a2f] placeholder:text-[#4b5c6e] focus:border-[#0504aa] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 min-h-12 shrink-0 items-center justify-center rounded-lg bg-[#c24e10] px-6 text-base font-bold text-white transition hover:bg-[#a8410b] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        >
          {loading ? 'Scanning Live Site...' : 'Run Free Check →'}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#4b5c6e]">
        <span>Quick live test:</span>
        <button
          type="button"
          onClick={() => runCheck('https://lionheartadvertising.com')}
          className="inline-flex min-h-11 items-center rounded-md border border-[#071a2f]/18 bg-[#faf8f4] px-3 py-1.5 font-mono text-xs font-bold text-[#0504aa] transition hover:border-[#0504aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        >
          Test lionheartadvertising.com
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900"
        >
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-8 border-t border-[#071a2f]/12 pt-8">
          {/* Score + 4 KPI Summary */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-[#071a2f] p-5 text-white">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#e8b84b]">
                AI CITATION READINESS
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-4xl font-extrabold">{result.score}/100</span>
                <span className="rounded bg-white/15 px-2.5 py-0.5 font-mono text-sm font-bold text-[#e8b84b]">
                  Grade {result.grade}
                </span>
              </div>
              <p className="mt-2 truncate font-mono text-xs text-white/80">
                {result.hostname} · {result.responseTimeMs} ms
              </p>
            </div>

            <div className="rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                LLMS.TXT &amp; FULL FEED
              </p>
              <p className="mt-2 text-2xl font-extrabold text-[#071a2f]">
                {result.llms.present ? (result.llms.isPluginDump ? 'Plugin Basic' : 'Valid Markdown') : 'Missing'}
              </p>
              <p className="mt-1.5 text-xs text-[#1c3145]">
                /llms-full.txt: <strong>{result.llms.fullPresent ? 'Live' : 'Missing'}</strong> ·{' '}
                {result.llms.present ? `${result.llms.linkCount} links` : '0 links'}
              </p>
            </div>

            <div className="rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                ROBOTS.TXT AI BOTS
              </p>
              <p className="mt-2 text-2xl font-extrabold text-[#071a2f]">
                {result.robots.allowedBotsCount}/{result.robots.totalBots} Allowed
              </p>
              <p className="mt-1.5 text-xs text-[#1c3145]">
                Explicit Allow rules: <strong>{result.robots.explicitBotsCount}/{result.robots.totalBots}</strong>
              </p>
            </div>

            <div className="rounded-xl border border-[#071a2f]/14 bg-[#faf8f4] p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
                TEXT-TO-HTML RATIO
              </p>
              <p className="mt-2 text-2xl font-extrabold text-[#071a2f]">
                {result.page.textHtmlRatio}%
              </p>
              <p className="mt-1.5 text-xs text-[#1c3145]">
                {result.page.htmlKb} KB HTML · {result.page.wordCount} words · {result.page.h1Count} H1
              </p>
            </div>
          </div>

          {/* 7-Bot robots.txt Matrix */}
          <div>
            <h3 className="text-lg font-extrabold text-[#071a2f]">
              1. AI Crawler Access Matrix (robots.txt)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {result.robots.bots.map((bot) => {
                const badgeClass =
                  bot.status === 'allowed-explicit'
                    ? 'bg-emerald-900 text-white'
                    : bot.status === 'allowed-default'
                      ? 'bg-[#071a2f] text-white'
                      : 'bg-red-800 text-white'
                const statusLabel =
                  bot.status === 'allowed-explicit'
                    ? 'Explicit Allow'
                    : bot.status === 'allowed-default'
                      ? 'Allowed (Default)'
                      : 'Blocked'
                return (
                  <div
                    key={bot.name}
                    className="rounded-lg border border-[#071a2f]/14 bg-[#faf8f4] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#071a2f]">{bot.name}</span>
                      <span className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${badgeClass}`}>
                        {statusLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4b5c6e]">{bot.owner}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* JSON-LD E-E-A-T Entity Checklist */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-extrabold text-[#071a2f]">
                2. Connected Schema.org JSON-LD &amp; E-E-A-T Entity Graph
              </h3>
              <p className="font-mono text-xs text-[#4b5c6e]">
                {result.schema.blockCount} JSON-LD blocks · {result.schema.parseErrors} parse errors · {result.schema.sameAsCount} sameAs links
              </p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SCHEMA_CHECK_LABELS.map((item) => {
                const ok = result.schema.checks[item.key]
                return (
                  <div
                    key={item.key}
                    className={`rounded-lg border p-3.5 ${
                      ok
                        ? 'border-emerald-800/30 bg-emerald-50/70'
                        : 'border-[#071a2f]/14 bg-[#faf8f4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#071a2f]">{item.label}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                          ok ? 'bg-emerald-900 text-white' : 'bg-[#7a631f] text-white'
                        }`}
                      >
                        {ok ? 'PASS' : 'MISSING'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4b5c6e]">{item.impact}</p>
                  </div>
                )
              })}
            </div>

            {result.schema.types.length > 0 && (
              <p className="mt-3 text-xs leading-relaxed text-[#4b5c6e]">
                <strong className="text-[#071a2f]">Detected @type nodes:</strong>{' '}
                <span className="font-mono">{result.schema.types.join(', ')}</span>
              </p>
            )}
          </div>

          {/* Starter llms.txt Generator */}
          <div className="rounded-xl border border-[#071a2f]/15 bg-[#faf8f4] p-5 sm:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f]">
              3. READY-TO-DEPLOY STARTER LLMS.TXT FOR {result.hostname.toUpperCase()}
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-[#071a2f]">
              Copy or Download Your Custom /llms.txt Template
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#1c3145]">
              Upload this file to your website root at <code>{result.hostname}/llms.txt</code> and fill in the bracketed address, pricing, and Google Business Profile link.
            </p>
            <pre className="mt-4 max-h-72 overflow-auto rounded-lg border border-[#071a2f]/14 bg-white p-4 font-mono text-xs leading-relaxed text-[#071a2f] whitespace-pre-wrap break-words">
              {result.starterLlmsTxt}
            </pre>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyStarter}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#c24e10] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a8410b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                {copiedStarter ? 'Copied Starter llms.txt' : 'Copy Starter llms.txt'}
              </button>
              <button
                type="button"
                onClick={downloadStarter}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#071a2f] bg-white px-5 py-2.5 text-sm font-bold text-[#071a2f] transition hover:bg-[#071a2f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                Download llms.txt File
              </button>
              <Link
                href={`/contact?plan=aeo-geo-engine&url=${encodeURIComponent(result.hostname)}`}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#0504aa] bg-white px-5 py-2.5 text-sm font-bold text-[#0504aa] transition hover:bg-[#0504aa] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
              >
                Have Lion Heart Fix Every Gap →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
