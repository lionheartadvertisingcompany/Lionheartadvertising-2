export interface LocationFaq {
  question: string
  answer: string
}

export interface LocationSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
}

export interface GeoLocationData {
  slug: string
  name: string
  shortName: string
  county: string
  state: string
  zipCodes: string[]
  distanceFromHQ: string
  ring: 'Inner Ring (0–6 Miles)' | 'Outer Ring (6–15 Miles)'
  lat: number
  lng: number
  corridors: string[]
  keyIndustries: string[]
  metaTitle: string
  metaDesc: string
  h1: string
  eyebrow: string
  heroLead: string
  directAnswerSummary: string
  aiPromptsTargeted: string[]
  sections: LocationSection[]
  faqs: LocationFaq[]
  nearbySlugs: string[]
}
