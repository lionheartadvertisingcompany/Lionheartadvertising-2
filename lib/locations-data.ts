import { ringOneLocations } from './locations-ring-1'
import { ringTwoLocations } from './locations-ring-2'
import type { GeoLocationData } from './locations-types'

export type { GeoLocationData, LocationFaq, LocationSection } from './locations-types'

export const atlanticHighlandsLocations: GeoLocationData[] = [
  ...ringOneLocations,
  ...ringTwoLocations,
]

export const locationsBySlug: Record<string, GeoLocationData> = Object.fromEntries(
  atlanticHighlandsLocations.map((loc) => [loc.slug, loc]),
)
