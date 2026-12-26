'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Play, Pause, RotateCcw, Volume2, VolumeX, CheckCircle2, PhoneCall, MessageSquare } from 'lucide-react'

interface DialogueTurn {
  speaker: 'ai' | 'caller'
  label: string
  text: string
  translation?: string
}

interface VoiceScenario {
  id: string
  tabLabel: string
  niche: string
  market: string
  language: 'en-US' | 'es-US'
  languageBadge: string
  callTime: string
  pickupSpeed: string
  jobValue: string
  industryHref: string
  outcomeSummary: string
  smsSent: string
  crmFields: { label: string; value: string }[]
  turns: DialogueTurn[]
}

const SCENARIOS: VoiceScenario[] = [
  {
    id: 'flood-nj',
    tabLabel: '2 AM Flood Rescue',
    niche: 'Plumbing & Water Mitigation',
    market: 'Middletown, NJ 07748',
    language: 'en-US',
    languageBadge: 'English • Emergency',
    callTime: '2:14 AM',
    pickupSpeed: '1.4 sec (Ring 1)',
    jobValue: '$6,800 Est.',
    industryHref: '/industries/water-fire-mold-restoration',
    outcomeSummary: 'Dispatched on-call water crew + sent shutoff-valve safety text in 42 seconds.',
    smsSent:
      'Hi Mark, your emergency water mitigation crew is confirmed for 3:00 AM at 418 Kings Hwy, Middletown. Reply with a quick basement photo if safe to do so.',
    crmFields: [
      { label: 'Urgency', value: 'CRITICAL: Active Basement Leak' },
      { label: 'Service Town', value: 'Middletown, NJ (07748)' },
      { label: 'Dispatch Slot', value: 'On-Call Crew Alerted • ETA 45 min' },
      { label: 'Insurance', value: 'Homeowners Policy: Chubb' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Thank you for calling Coastal Shore Plumbing and Water Mitigation. This line is answered live 24 hours a day. How can I help you right now?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Mark)',
        text: 'Our hot water heater just split open in the basement and water is pouring across the finished floor. Can someone come tonight?',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Yes, we have an emergency extraction truck on call in Monmouth County right now. First, were you able to close the cold-water shutoff valve above the tank?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Mark)',
        text: 'Yes, I just turned it off, so it slowed down, but there is about an inch of standing water.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Good job shutting that off. What is your street address and best mobile number so I can dispatch our Middletown crew and text you their arrival ETA?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Mark)',
        text: '418 Kings Highway in Middletown, 07748. My cell is the number I am calling from.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Got it, Mark. I am paging our lead technician right now for a 3:00 AM arrival and texting you a confirmation link where you can drop a quick photo if you want. Help is on the way.',
      },
    ],
  },
  {
    id: 'roof-fl',
    tabLabel: 'Post-Storm Roof',
    niche: 'Roofing & Storm Restoration',
    market: 'Delray Beach, FL 33445',
    language: 'en-US',
    languageBadge: 'English • High Ticket',
    callTime: '6:42 PM',
    pickupSpeed: '1.6 sec (Ring 1)',
    jobValue: '$22,500 Est.',
    industryHref: '/industries/roofing-storm-restoration',
    outcomeSummary: 'Booked next-morning 9:00 AM estimator inspection + captured barrel-tile roof scope.',
    smsSent:
      'Confirmed! Your licensed roofing estimator is scheduled for tomorrow at 9:00 AM in Lake Ida, Delray Beach. Reply with any ceiling stain photos ahead of our visit.',
    crmFields: [
      { label: 'Roof Material', value: 'Barrel Tile • 2,900 sq ft' },
      { label: 'Service Town', value: 'Delray Beach, FL (33444)' },
      { label: 'Booked Slot', value: 'Tomorrow 9:00 AM: Estimator #2' },
      { label: 'Project Scope', value: 'Wind Damage + Full Replacement Quote' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Good evening, thank you for calling Atlantic Palm Roofing. Are you calling about an active leak or a roof inspection estimate?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Diane)',
        text: 'That heavy squall knocked several tiles off our back slope and I see a damp spot on the lanai ceiling. Nobody else is picking up tonight.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'I can get a licensed estimator onto your roof tomorrow morning. Are you located here in Delray Beach, Boca Raton, or Boynton?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Diane)',
        text: 'Lake Ida in Delray Beach. The tile roof is about 19 years old so we may just replace the whole thing.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Understood. We have a 9:00 AM or 11:30 AM inspection window open tomorrow with full wind-mitigation measurements included. Which fits better?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Diane)',
        text: '9:00 AM works great.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'You are locked in for 9:00 AM tomorrow, Diane. I just sent a calendar text to your phone so you can reply with any photos beforehand.',
      },
    ],
  },
  {
    id: 'hvac-es',
    tabLabel: 'Español AC Repair',
    niche: 'HVAC & Air Conditioning',
    market: 'Long Branch, NJ 07740',
    language: 'es-US',
    languageBadge: 'Bilingual Español → EN CRM',
    callTime: '7:28 PM',
    pickupSpeed: '1.5 sec (Ring 1)',
    jobValue: '$9,400 System / Repair',
    industryHref: '/industries/hvac-air-conditioning',
    outcomeSummary: 'Auto-switched to fluent Spanish mid-call, booked 8:30 AM diagnostic, delivered English dispatch brief.',
    smsSent:
      'Confirmado, Carlos: su técnico de aire acondicionado llega mañana a las 8:30 AM en Long Branch. Recibirá un aviso 20 minutos antes.',
    crmFields: [
      { label: 'Caller Language', value: 'Spanish (Auto-Detected)' },
      { label: 'English CRM Brief', value: 'Central AC blowing warm air; 14-yr condenser' },
      { label: 'Service Town', value: 'Long Branch, NJ (07740)' },
      { label: 'Booked Slot', value: 'Tomorrow 8:30 AM: Service Van #4' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Buenas tardes, gracias por llamar a Jersey Shore Heating and Cooling. ¿En qué podemos ayudarle hoy?',
        translation: 'Good evening, thank you for calling Jersey Shore Heating and Cooling. How can we help you today?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Carlos)',
        text: 'Hola, mi aire acondicionado dejó de enfriar hace dos horas y hace muchísimo calor en la casa.',
        translation: 'Hi, my air conditioner stopped cooling two hours ago and it is very hot inside the house.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Con mucho gusto le ayudamos de inmediato. ¿El termostato enciende y sale aire tibio, o la unidad está completamente apagada?',
        translation: 'We will gladly help right away. Does the thermostat turn on with warm air blowing, or is the unit completely off?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Carlos)',
        text: 'Sale aire tibio. El equipo ya tiene como catorce años aquí en Long Branch.',
        translation: 'Warm air is blowing out. The system is about fourteen years old here in Long Branch.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Perfecto. Tengo un técnico disponible mañana a primera hora a las 8:30 AM para diagnosticar la falla y darle opciones claras de reparación o reemplazo. ¿Le reservo esa cita?',
        translation: 'Perfect. I have a technician available first thing tomorrow at 8:30 AM to diagnose the issue and give clear repair or replacement options. Shall I reserve that slot?',
      },
      {
        speaker: 'caller',
        label: 'Homeowner (Carlos)',
        text: 'Sí, por favor, a las 8:30 AM está perfecto.',
        translation: 'Yes please, 8:30 AM is perfect.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Listo, Carlos. Queda confirmado para mañana a las 8:30 AM y le acabo de enviar la confirmación por mensaje de texto.',
        translation: 'All set, Carlos. You are confirmed for tomorrow at 8:30 AM and I just sent confirmation via text.',
      },
    ],
  },
  {
    id: 'dental-nj',
    tabLabel: 'Dental Implant',
    niche: 'Dental & Orthodontics',
    market: 'Red Bank, NJ 07701',
    language: 'en-US',
    languageBadge: 'English • High-LTV Case',
    callTime: '5:55 PM',
    pickupSpeed: '1.3 sec (Ring 1)',
    jobValue: '$7,400 Case',
    industryHref: '/industries/dental-orthodontics',
    outcomeSummary: 'Booked 3D CBCT implant consultation + sent digital new-patient intake link.',
    smsSent:
      'Hi Rachel! Your complimentary 3D dental implant consultation in Red Bank is booked for Thursday at 2:15 PM. Tap here to complete your 2-minute intake form.',
    crmFields: [
      { label: 'Treatment Interest', value: 'Single Dental Implant + Crown' },
      { label: 'Location', value: 'Red Bank, NJ (07701)' },
      { label: 'Booked Slot', value: 'Thursday 2:15 PM: Dr. Consult' },
      { label: 'Financing Asked', value: 'Yes: Monthly Payment Plan Info Sent' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Thank you for calling Broad Street Dental Aesthetics in Red Bank. Our front desk is closed for the evening, but I can answer questions or book your visit right now.',
      },
      {
        speaker: 'caller',
        label: 'Patient (Rachel)',
        text: 'Hi, I broke a back molar last week and my dentist recommended an implant. Do you offer free implant consultations and payment plans?',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Yes, we include a complimentary 3D scan consultation and flexible monthly financing options. Would you prefer an afternoon visit this Thursday or Friday morning?',
      },
      {
        speaker: 'caller',
        label: 'Patient (Rachel)',
        text: 'Thursday afternoon after 2:00 PM works best.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'I have Thursday at 2:15 PM open. Let me confirm your full name and send our short two-minute patient form by text so you skip waiting-room paperwork.',
      },
    ],
  },
  {
    id: 'legal-fl',
    tabLabel: 'Evening Law Intake',
    niche: 'Law Firms & Legal Intake',
    market: 'West Palm Beach, FL 33401',
    language: 'en-US',
    languageBadge: 'English • Retainer Intake',
    callTime: '8:19 PM',
    pickupSpeed: '1.5 sec (Ring 1)',
    jobValue: '$24,000+ Fee Value',
    industryHref: '/industries/law-firms-legal-intake',
    outcomeSummary: 'Captured non-privileged accident facts, verified no prior counsel, booked 9:30 AM partner callback.',
    smsSent:
      'Thank you for contacting Palm Beach Injury Counsel. Your confidential case evaluation with our senior attorney is scheduled for 9:30 AM tomorrow.',
    crmFields: [
      { label: 'Case Type', value: 'Commercial Truck Rear-End: I-95' },
      { label: 'Injury Status', value: 'ER Visit Completed Tonight' },
      { label: 'Prior Counsel', value: 'None: Unrepresented' },
      { label: 'Partner Callback', value: 'Tomorrow 9:30 AM (High Priority)' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Thank you for calling Palm Beach Injury Counsel. I can gather your initial details confidentially and schedule a direct consultation with an attorney. Were you or a family member injured?',
      },
      {
        speaker: 'caller',
        label: 'Prospective Client (David)',
        text: 'Yes, a delivery box truck rear-ended my SUV on I-95 near Okeechobee this afternoon. I just left the ER with neck and shoulder pain.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'I am very sorry that happened, David. To help our partner prepare, did police file a crash report at the scene, and have you spoken with another attorney yet?',
      },
      {
        speaker: 'caller',
        label: 'Prospective Client (David)',
        text: 'Yes, FHP wrote a report and cited the truck driver. I have not hired anyone yet.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Thank you. I have flagged this as urgent for our managing attorney for 9:30 AM tomorrow and texted you a confirmation link. Please rest up tonight.',
      },
    ],
  },
  {
    id: 'senior-care',
    tabLabel: 'Sunday Senior Care',
    niche: 'Home Care & Senior Living',
    market: 'Boca Raton, FL 33432',
    language: 'en-US',
    languageBadge: 'English • Compassionate',
    callTime: 'Sunday 10:08 AM',
    pickupSpeed: '1.4 sec (Ring 1)',
    jobValue: '$70,700 / yr LTV',
    industryHref: '/industries/home-care-senior-living',
    outcomeSummary: 'Calmly captured hospital discharge timeline and booked Monday 10:00 AM RN home assessment.',
    smsSent:
      'Hi Susan, thank you for trusting Coastal Care Partners. Our Director of Nursing is confirmed to meet your family tomorrow at 10:00 AM in Boca Raton.',
    crmFields: [
      { label: 'Care Need', value: 'Post-Hip Discharge • 40 hrs/wk Private Pay' },
      { label: 'Hospital', value: 'Boca Raton Regional: Mon Discharge' },
      { label: 'RN Assessment', value: 'Monday 10:00 AM: Family Home' },
      { label: 'On-Call Nurse', value: 'Notified Immediately via SMS' },
    ],
    turns: [
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Good morning, thank you for calling Coastal Care Partners. Take your time: are you calling to arrange care for yourself or a loved one?',
      },
      {
        speaker: 'caller',
        label: 'Adult Daughter (Susan)',
        text: 'For my mom. She is being discharged from Boca Raton Regional tomorrow after hip surgery and cannot be home alone safely.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'We help families with short-notice hospital discharges every week, Susan. Does your mother need daytime assistance, overnight support, or full 24-hour care to start?',
      },
      {
        speaker: 'caller',
        label: 'Adult Daughter (Susan)',
        text: 'About eight hours a day five days a week to start, maybe more the first week.',
      },
      {
        speaker: 'ai',
        label: 'Lion Heart AI Receptionist',
        text: 'Our Director of Nursing can meet you right at your mother’s home tomorrow at 10:00 AM so a vetted aide is ready the moment she arrives. Does 10:00 AM work?',
      },
      {
        speaker: 'caller',
        label: 'Adult Daughter (Susan)',
        text: 'Yes, that is such a relief. Thank you for picking up on a Sunday.',
      },
    ],
  },
]

export function AiVoiceDemoPlayer() {
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const [audioMuted, setAudioMuted] = useState(false)
  const [completed, setCompleted] = useState(false)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null)
  const playingRef = useRef(false)
  const mutedRef = useRef(false)

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0]

  const getTurnAudioUrl = (scenId: string, idx: number) =>
    `/audio/demos/${scenId}/turn-${idx}.mp3`

  const clearAudio = () => {
    if (audioRef.current) {
      audioRef.current.onended = null
      audioRef.current.onerror = null
      audioRef.current.pause()
      audioRef.current.src = ''
      audioRef.current = null
    }
    if (preloadAudioRef.current) {
      preloadAudioRef.current.src = ''
      preloadAudioRef.current = null
    }
  }

  useEffect(() => {
    mutedRef.current = audioMuted
    if (audioMuted && audioRef.current) {
      audioRef.current.muted = true
    } else if (!audioMuted && audioRef.current) {
      audioRef.current.muted = false
    }
  }, [audioMuted])

  const stopPlayback = () => {
    playingRef.current = false
    setIsPlaying(false)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    clearAudio()
  }

  useEffect(() => {
    return () => stopPlayback()
  }, [])

  const speakOrAdvance = (scen: VoiceScenario, idx: number) => {
    if (!playingRef.current) return
    if (idx >= scen.turns.length) {
      clearAudio()
      playingRef.current = false
      setIsPlaying(false)
      setCompleted(true)
      return
    }

    setActiveIndex(idx)
    const turn = scen.turns[idx]
    const fallbackMs = Math.max(2400, Math.min(5800, turn.text.length * 46))

    if (!mutedRef.current && typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      try {
        // Reuse preloaded audio element if it matches this turn, otherwise create fresh
        const nextUrl = getTurnAudioUrl(scen.id, idx)
        let audio: HTMLAudioElement
        if (preloadAudioRef.current && preloadAudioRef.current.dataset.turnUrl === nextUrl) {
          audio = preloadAudioRef.current
          preloadAudioRef.current = null
        } else {
          audio = new Audio(nextUrl)
          audio.preload = 'auto'
        }

        if (audioRef.current) {
          audioRef.current.onended = null
          audioRef.current.onerror = null
          audioRef.current.pause()
        }
        audioRef.current = audio
        audio.muted = mutedRef.current

        // Preload upcoming turn while current clip plays for crisp natural turn-taking
        if (idx + 1 < scen.turns.length) {
          const upcomingUrl = getTurnAudioUrl(scen.id, idx + 1)
          const pre = new Audio(upcomingUrl)
          pre.preload = 'auto'
          pre.dataset.turnUrl = upcomingUrl
          preloadAudioRef.current = pre
        }

        let advanced = false
        const advanceOnce = () => {
          if (advanced || !playingRef.current) return
          advanced = true
          if (timerRef.current) clearTimeout(timerRef.current)
          timerRef.current = setTimeout(() => speakOrAdvance(scen, idx + 1), 320)
        }

        audio.onended = advanceOnce
        audio.onerror = () => {
          if (!playingRef.current) return
          timerRef.current = setTimeout(advanceOnce, fallbackMs)
        }

        const playPromise = audio.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (!playingRef.current) return
            timerRef.current = setTimeout(advanceOnce, fallbackMs)
          })
        }
        return
      } catch {
        // Gracefully fall back to visual timed transcript if audio cannot initialize
      }
    }

    timerRef.current = setTimeout(() => speakOrAdvance(scen, idx + 1), fallbackMs)
  }

  const handleSelectScenario = (id: string) => {
    stopPlayback()
    setScenarioId(id)
    setActiveIndex(-1)
    setCompleted(false)
  }

  const handleJumpToTurn = (idx: number) => {
    stopPlayback()
    setCompleted(false)
    playingRef.current = true
    setIsPlaying(true)
    speakOrAdvance(scenario, idx)
  }

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback()
      return
    }
    const startIdx = completed || activeIndex < 0 ? 0 : activeIndex
    setCompleted(false)
    playingRef.current = true
    setIsPlaying(true)
    speakOrAdvance(scenario, startIdx)
  }

  const handleReset = () => {
    stopPlayback()
    setActiveIndex(-1)
    setCompleted(false)
  }

  return (
    <div className="rounded-2xl border border-[#071a2f]/15 bg-white p-5 shadow-lg sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lh-eyebrow">STUDIO NEURAL VOICE LAB // 6 REAL SERVICE CALLS</p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#071a2f] sm:text-3xl">
            Hear How Our AI Answers Calls &amp; Books Jobs in Under 2 Rings
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setAudioMuted((v) => !v)}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#071a2f]/18 bg-[#f5f7fb] px-4 py-2 text-xs font-bold text-[#071a2f] hover:border-[#0504aa]"
          aria-pressed={audioMuted}
        >
          {audioMuted ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4 text-[#0504aa]" aria-hidden="true" />}
          {audioMuted ? 'Transcript-Only Mode' : 'HD Neural Audio On'}
        </button>
      </div>

      {/* Scenario Selector Tabs */}
      <div
        role="tablist"
        aria-label="Choose an AI voice service call scenario"
        className="lh-tab-scroll mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
      >
        {SCENARIOS.map((s) => {
          const active = s.id === scenario.id
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectScenario(s.id)}
              className={
                'min-h-[44px] shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors ' +
                (active
                  ? 'border-[#071a2f] bg-[#071a2f] text-white shadow-sm'
                  : 'border-[#071a2f]/18 bg-[#f5f7fb] text-[#071a2f] hover:border-[#0504aa]')
              }
            >
              {s.tabLabel}
            </button>
          )
        })}
      </div>

      {/* Telemetry Strip + Player Controls */}
      <div className="mt-6 rounded-xl bg-[#071a2f] p-5 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#dd9933]/20 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold uppercase text-[#f3c15b]">
                {scenario.languageBadge}
              </span>
              <span className="font-mono text-xs text-white/75">
                {scenario.niche} · {scenario.market}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-xs sm:max-w-lg">
              <div className="rounded-lg bg-white/10 px-3 py-2">
                <span className="block font-mono text-[0.64rem] uppercase text-white/65">Call Time</span>
                <span className="font-bold text-white">{scenario.callTime}</span>
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-2">
                <span className="block font-mono text-[0.64rem] uppercase text-white/65">Pickup</span>
                <span className="font-bold text-[#f3c15b]">{scenario.pickupSpeed}</span>
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-2">
                <span className="block font-mono text-[0.64rem] uppercase text-white/65">Rescued Value</span>
                <span className="font-bold text-emerald-300">{scenario.jobValue}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#c24e10] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#a8410b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
            >
              {isPlaying ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
              {isPlaying ? 'Pause Simulation' : completed ? 'Replay Call Demo' : 'Play Live Call Demo'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset demo"
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Live Transcript + Real-Time CRM Booking Output */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <p className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#3f5368]">
            Live Call Transcript ({scenario.turns.length} Turns)
          </p>
          <div className="space-y-3" aria-live="polite">
            {scenario.turns.map((turn, idx) => {
              const isCurrent = idx === activeIndex
              const isSpoken = activeIndex === -1 || idx <= activeIndex || completed
              return (
                <div
                  key={`${scenario.id}-${idx}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleJumpToTurn(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleJumpToTurn(idx)
                    }
                  }}
                  className={
                    'cursor-pointer rounded-xl border p-4 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0504aa] ' +
                    (isCurrent
                      ? 'border-[#0504aa] bg-[#0504aa]/5 shadow-sm ring-2 ring-[#0504aa]/15'
                      : isSpoken
                        ? turn.speaker === 'ai'
                          ? 'border-[#071a2f]/12 bg-[#f5f7fb] hover:border-[#0504aa]/40'
                          : 'border-[#071a2f]/10 bg-white hover:border-[#0504aa]/40'
                        : 'border-[#071a2f]/8 bg-white/60 opacity-55 hover:opacity-100')
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={
                        'font-mono text-[0.68rem] font-bold uppercase tracking-wider ' +
                        (turn.speaker === 'ai' ? 'text-[#0504aa]' : 'text-[#7a631f]')
                      }
                    >
                      {turn.label}
                    </span>
                    {isCurrent && (
                      <span className="rounded-full bg-[#0504aa] px-2 py-0.5 font-mono text-[0.62rem] font-bold text-white">
                        SPEAKING
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#071a2f]">{turn.text}</p>
                  {turn.translation && (
                    <p className="mt-1.5 border-t border-[#071a2f]/10 pt-1.5 text-xs italic text-[#3f5368]">
                      English CRM Translation: {turn.translation}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-emerald-600/25 bg-emerald-50/70 p-5">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-emerald-900">
              <CheckCircle2 className="size-4 text-emerald-700" aria-hidden="true" />
              Automated Booking &amp; CRM Capture
            </div>
            <p className="mt-2 text-sm font-semibold text-[#071a2f]">{scenario.outcomeSummary}</p>
            <dl className="mt-4 space-y-2.5 border-t border-emerald-700/15 pt-3 text-xs">
              {scenario.crmFields.map((f) => (
                <div key={f.label} className="flex justify-between gap-3">
                  <dt className="font-mono uppercase text-[#3f5368]">{f.label}</dt>
                  <dd className="text-right font-bold text-[#071a2f]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-[#071a2f]/12 bg-[#f5f7fb] p-5">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#0504aa]">
              <MessageSquare className="size-4" aria-hidden="true" />
              Instant &lt;60s Caller Confirmation SMS
            </div>
            <p className="mt-2.5 rounded-xl bg-white p-3.5 text-xs leading-relaxed text-[#071a2f] shadow-xs">
              &ldquo;{scenario.smsSent}&rdquo;
            </p>
          </div>

          <div className="rounded-xl border border-[#0504aa]/20 bg-white p-5">
            <p className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[#7a631f]">
              DEPLOY ON YOUR NUMBER IN 5 DAYS
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3f5368]">
              Hear a custom AI receptionist trained on your exact business name, services, and territory for $499/month month-to-month.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link href="/contact" className="lh-btn-primary w-full text-center">
                Build My Custom Voice Demo ↗
              </Link>
              <Link
                href={scenario.industryHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#071a2f]/18 px-4 py-2 text-xs font-bold text-[#071a2f] hover:border-[#0504aa] hover:text-[#0504aa]"
              >
                <PhoneCall className="mr-1.5 size-3.5" aria-hidden="true" />
                Inspect {scenario.niche} Blueprint →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
