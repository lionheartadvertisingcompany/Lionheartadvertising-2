import { industriesPart1 } from './industries-part-1'
import { industriesPart2 } from './industries-part-2'
import { industriesPart3 } from './industries-part-3'
import { industriesPart4 } from './industries-part-4'
import type { IndustryData } from './industries-types'

export type { IndustryData, IndustryFaq, IndustrySection } from './industries-types'

export const allIndustries: IndustryData[] = [
  ...industriesPart1,
  ...industriesPart2,
  ...industriesPart3,
  ...industriesPart4,
]

export const industriesBySlug: Record<string, IndustryData> = Object.fromEntries(
  allIndustries.map((ind) => [ind.slug, ind]),
)
