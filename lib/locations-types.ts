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

export type LocationRegion = 'nj' | 'fl'

export interface GeoLocationData {
  slug: string
  region?: LocationRegion
  name: string
  shortName: string
  county: string
  state: string
  zipCodes: string[]
  distanceFromHQ: string
  ring:
    | 'Inner Ring (0–6 Miles)'
    | 'Outer Ring (6–15 Miles)'
    | 'Outer Ring (6–18 Miles)'
    | 'Ring 3 (15–25 Miles)'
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
