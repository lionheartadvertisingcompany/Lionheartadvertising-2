import { ringOneLocations } from './locations-ring-1'
import { ringTwoLocations } from './locations-ring-2'
import { ringThreeLocations } from './locations-ring-3'
import { flRingOneLocations } from './locations-fl-ring-1'
import { flRingTwoLocations } from './locations-fl-ring-2'
import type { GeoLocationData } from './locations-types'

export type { GeoLocationData, LocationFaq, LocationRegion, LocationSection } from './locations-types'

export const atlanticHighlandsLocations: GeoLocationData[] = [
  ...ringOneLocations,
  ...ringTwoLocations,
  ...ringThreeLocations,
].map((loc) => ({ ...loc, region: loc.region ?? 'nj' }))

export const delrayBeachLocations: GeoLocationData[] = [
  ...flRingOneLocations,
  ...flRingTwoLocations,
].map((loc) => ({ ...loc, region: loc.region ?? 'fl' }))

export const allLocations: GeoLocationData[] = [
  ...atlanticHighlandsLocations,
  ...delrayBeachLocations,
]

export const locationsBySlug: Record<string, GeoLocationData> = Object.fromEntries(
  allLocations.map((loc) => [loc.slug, loc]),
)
