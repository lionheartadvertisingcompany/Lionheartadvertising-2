'use client'

import { useState } from 'react'
import Link from 'next/link'

type ScenarioKey = 'inbound-en' | 'inbound-es' | 'outbound-speed'

interface ScenarioStep {
  speaker: 'caller' | 'ai' | 'system'
  time: string
  text: string
}

interface Scenario {
  title: string
  badge: string
  summary: string
  metrics: { label: string; value: string }[]
  transcript: ScenarioStep[]
}

const SCENARIOS: Record<ScenarioKey, Scenario> = {
  'inbound-en': {
    title: 'After-Hours Emergency Inbound (English)',
    badge: 'INBOUND VOICE // < 2 RINGS',
    summary:
      'A homeowner in Middletown (07748) calls at 7:42 PM with an active leak. Instead of hitting voicemail and calling the next Google Maps listing, your AI Receptionist answers naturally, qualifies scope, and locks the appointment.',
    metrics: [
      { label: 'Answer Speed', value: '1.8 sec (Ring 2)' },
      { label: 'Language', value: 'Natural English' },
      { label: 'Outcome', value: 'Booked 8:30 AM Slot + SMS Sent' },
    ],
    transcript: [
      {
        speaker: 'ai',
        time: '00:02',
        text: 'Thank you for calling Jersey Shore Roofing & Exterior in Monmouth County. This is Maya: how can I help you this evening?',
      },
      {
        speaker: 'caller',
        time: '00:07',
        text: 'Hi, we just noticed water coming through our upstairs ceiling near Route 35 in Middletown after the storm. Can someone inspect tomorrow morning?',
      },
      {
        speaker: 'ai',
        time: '00:14',
        text: 'I can get an estimator out to Middletown first thing tomorrow. Are you at a single-family home, and is there active dripping right now so I can flag urgent tarp priority?',
      },
      {
        speaker: 'caller',
        time: '00:23',
        text: 'Yes, two-story colonial on Nut Swamp Road. Slow drip into a bucket right now.',
      },
      {
        speaker: 'ai',
        time: '00:31',
        text: 'Got it: I have an 8:30 AM urgent inspection window open tomorrow. I am booking that under your phone number and texting your confirmation link right now.',
      },
      {
        speaker: 'system',
        time: '00:36',
        text: 'CRM & Owner SMS Dispatched → Lead Qualified (Middletown 07748 • Urgent Storm Leak • 8:30 AM Booked • Est. Value $3,500–$14,000).',
      },
    ],
  },
  'inbound-es': {
    title: 'Bilingual Spanish Call Intake (No Menu Trees)',
    badge: 'BILINGUAL EN/ES // AUTO-DETECT',
    summary:
      'A Spanish-speaking caller in Long Branch (07740) or Delray Beach (33445) calls during lunch rush. Zero robotic "Press 2 for Español": the receptionist switches smoothly to natural Spanish and books the consult.',
    metrics: [
      { label: 'Language Switch', value: 'Automatic (< 1 sec)' },
      { label: 'Fluency', value: 'Native EN / ES' },
      { label: 'Outcome', value: 'Bilingual Intake + English Owner Summary' },
    ],
    transcript: [
      {
        speaker: 'ai',
        time: '00:02',
        text: 'Good afternoon, thank you for calling Coastal Family Dental. How can I help you today?',
      },
      {
        speaker: 'caller',
        time: '00:06',
        text: 'Hola, ¿hablan español? Necesito una cita urgente para un dolor de muela esta semana en Long Branch.',
      },
      {
        speaker: 'ai',
        time: '00:11',
        text: '¡Claro que sí! Con mucho gusto le ayudo en español. Tenemos espacios para evaluación de emergencia mañana a las 10:00 AM o a las 2:30 PM. ¿Cuál le funciona mejor?',
      },
      {
        speaker: 'caller',
        time: '00:21',
        text: 'A las 10:00 AM está perfecto. ¿Aceptan seguro Delta Dental?',
      },
      {
        speaker: 'ai',
        time: '00:27',
        text: 'Sí, trabajamos con Delta Dental. Reservo su cita para mañana a las 10:00 AM y le envío el mensaje de confirmación por texto en este momento.',
      },
      {
        speaker: 'system',
        time: '00:33',
        text: 'Bilingual Summary Logged in English → New Emergency Dental Patient (Long Branch 07740 • Delta Dental • Tomorrow 10:00 AM • Spanish SMS Confirmed).',
      },
    ],
  },
  'outbound-speed': {
    title: 'Outbound <30-Second Web-Lead Speed-to-Lead',
    badge: 'OUTBOUND AI // < 30s CALLBACK',
    summary:
      'A Red Bank or Holmdel prospect fills out a Google Ads or website quote form at 6:15 PM. Before they open a competitor tab, our outbound AI Speed-to-Lead agent calls AND texts within 30 seconds to lock the estimate.',
    metrics: [
      { label: 'Trigger Speed', value: '18 Seconds After Submit' },
      { label: 'Follow-Up', value: 'Voice Call + Instant SMS' },
      { label: 'Conversion Lift', value: 'Up to 3x Form-to-Booking' },
    ],
    transcript: [
      {
        speaker: 'system',
        time: '00:00',
        text: 'Website / Google Ads Lead Form Submitted → "HVAC AC Replacement Estimate: Red Bank 07701". Outbound AI workflow triggered automatically.',
      },
      {
        speaker: 'ai',
        time: '00:18',
        text: 'Hi David, this is Alex following up on the AC replacement quote you just requested on our site for Red Bank. Do you have 30 seconds so I can get your free on-site estimate locked in?',
      },
      {
        speaker: 'caller',
        time: '00:26',
        text: 'Wow, that was fast: yes, our central air compressor died yesterday and we want two options before the weekend.',
      },
      {
        speaker: 'ai',
        time: '00:33',
        text: 'We have a senior technician in Red Bank tomorrow between 1:00 PM and 3:00 PM who can quote both repair and full replacement on the spot. Should I hold that slot for you?',
      },
      {
        speaker: 'caller',
        time: '00:41',
        text: 'Yes, 1:00 PM works great.',
      },
      {
        speaker: 'system',
        time: '00:45',
        text: 'Appointment Synced to Calendar & GoHighLevel CRM → Red Bank 07701 • AC Replacement Estimate • Tomorrow 1:00 PM • Reminders Armed.',
      },
    ],
  },
}

export function AiVoiceSimulator() {
  const [active, setActive] = useState<ScenarioKey>('inbound-en')
  const scenario = SCENARIOS[active]

  return (
    <div className="rounded-3xl border border-[#0504aa]/20 bg-white p-6 shadow-md sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#071a2f]/10 pb-4">
        <div>
          <p className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#7a631f]">
            INTERACTIVE WORKFLOW WALKTHROUGH // INBOUND + OUTBOUND SPEED-TO-LEAD
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#071a2f]">
            Inspect Exactly How Our 24/7 AI Voice &amp; SMS Stack Captures Leads
          </h2>
        </div>
        <span className="rounded-full bg-[#c24e10]/12 px-3 py-1 font-mono text-xs font-bold text-[#a8410b]">
          {scenario.badge}
        </span>
      </div>

      {/* Scenario Switcher */}
      <div className="mt-5 grid gap-2 sm:grid-cols-3" role="tablist" aria-label="AI Voice Scenarios">
        {(
          [
            ['inbound-en', '1. After-Hours English Call'],
            ['inbound-es', '2. Bilingual Spanish Intake'],
            ['outbound-speed', '3. <30s Outbound Speed-to-Lead'],
          ] as [ScenarioKey, string][]
        ).map(([key, label]) => {
          const isSelected = active === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(key)}
              className={
                'min-h-[46px] rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] ' +
                (isSelected
                  ? 'border-[#0504aa] bg-[#071a2f] text-white shadow'
                  : 'border-[#071a2f]/15 bg-[#f6f7f9] text-[#071a2f] hover:border-[#0504aa]/50')
              }
            >
              {label}
            </button>
          )
        })}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#3f5368]">{scenario.summary}</p>

      {/* Metrics Strip */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {scenario.metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-[#071a2f]/10 bg-[#f5f7fb] px-4 py-3">
            <p className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[#7a631f]">
              {m.label}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#071a2f]">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Transcript View */}
      <div className="mt-5 space-y-3 rounded-2xl border border-[#071a2f]/10 bg-[#071a2f] p-5 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[0.68rem] uppercase tracking-wider text-[#dd9933]">
          <span>LIVE CALL &amp; CRM FLOW — {scenario.title.toUpperCase()}</span>
          <span>EN / ES • 24/7</span>
        </div>
        {scenario.transcript.map((step, i) => (
          <div
            key={i}
            className={
              'rounded-xl px-4 py-3 text-xs leading-relaxed ' +
              (step.speaker === 'ai'
                ? 'border border-[#3993d5]/35 bg-[#1c66a0]/35 text-white'
                : step.speaker === 'system'
                  ? 'border border-[#dd9933]/40 bg-[#dd9933]/15 font-mono text-[#ffe5b4]'
                  : 'border border-white/15 bg-white/5 text-white/90')
            }
          >
            <div className="mb-1 flex items-center justify-between font-mono text-[0.65rem] font-bold uppercase tracking-wider">
              <span
                className={
                  step.speaker === 'ai'
                    ? 'text-[#7ec3f5]'
                    : step.speaker === 'system'
                      ? 'text-[#dd9933]'
                      : 'text-[#ec7834]'
                }
              >
                {step.speaker === 'ai'
                  ? 'LION HEART AI RECEPTIONIST'
                  : step.speaker === 'system'
                    ? 'AUTOMATED CRM + SMS TRIGGER'
                    : 'LOCAL BUYER CALLER'}
              </span>
              <span className="text-white/60">{step.time}</span>
            </div>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-[#3f5368]">
          Integrates cleanly with <strong>GoHighLevel, HubSpot, ServiceTitan, Jobber, Housecall Pro, Dentrix, and Google Calendar</strong>—zero proprietary lock-in.
        </p>
        <Link
          href="/contact?plan=ai-voice-499"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#c24e10] px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-[#a8410b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa]"
        >
          Map This for Your Phone Line ↗
        </Link>
      </div>
    </div>
  )
}
