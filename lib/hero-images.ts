import manifestData from './image-manifest.json'
import { SITE_URL } from './seo'

export interface ImageManifestEntry {
  publicPath: string
  pagePath: string
  geoHub: string
  title: string
  subject: string
  alt: string
  description: string
  keywords: string[]
}

export type ImageManifestKey = keyof typeof manifestData

export const IMAGE_MANIFEST: Record<ImageManifestKey, ImageManifestEntry> = manifestData

const GEO_COORDS: Record<
  string,
  { city: string; state: string; zip: string; lat: number; lng: number; corridor: string }
> = {
  'atlantic-highlands-nj': {
    city: 'Atlantic Highlands',
    state: 'NJ',
    zip: '07716',
    lat: 40.4079,
    lng: -74.0343,
    corridor: '66 West Washington Ave, First Avenue & Route 36',
  },
  'atlantic-highlands-first-ave': {
    city: 'Atlantic Highlands',
    state: 'NJ',
    zip: '07716',
    lat: 40.4106,
    lng: -74.0349,
    corridor: 'First Avenue Business District & Atlantic Highlands Harbor',
  },
  'highlands-nj': {
    city: 'Highlands',
    state: 'NJ',
    zip: '07732',
    lat: 40.4051,
    lng: -73.9918,
    corridor: 'Bay Avenue, Route 36 & Sandy Hook Gateway',
  },
  'middletown-nj': {
    city: 'Middletown',
    state: 'NJ',
    zip: '07748',
    lat: 40.3962,
    lng: -74.1157,
    corridor: 'Route 35, Route 36, Leonardo, Belford, Navesink & Lincroft',
  },
  'rumson-fair-haven-nj': {
    city: 'Rumson',
    state: 'NJ',
    zip: '07760',
    lat: 40.3712,
    lng: -74.0001,
    corridor: 'River Road, Ridge Road & Oceanic Bridge (Two River Peninsula)',
  },
  'sea-bright-monmouth-beach-nj': {
    city: 'Sea Bright',
    state: 'NJ',
    zip: '07760',
    lat: 40.3609,
    lng: -73.9735,
    corridor: 'Ocean Avenue (Route 36) & Shrewsbury River Corridor',
  },
  'red-bank-nj': {
    city: 'Red Bank',
    state: 'NJ',
    zip: '07701',
    lat: 40.3471,
    lng: -74.0643,
    corridor: 'Broad Street, Monmouth Street & Riverview Medical Corridor',
  },
  'holmdel-hazlet-nj': {
    city: 'Holmdel',
    state: 'NJ',
    zip: '07733',
    lat: 40.3712,
    lng: -74.1802,
    corridor: 'Bell Works Metroburb, Route 35, Route 36 & GSP Exit 114/117',
  },
  'shrewsbury-eatontown-tinton-falls-nj': {
    city: 'Eatontown',
    state: 'NJ',
    zip: '07724',
    lat: 40.3059,
    lng: -74.0604,
    corridor: 'Route 35, Fort Monmouth & Netflix Studios Corridor, GSP Exit 105',
  },
  'long-branch-nj': {
    city: 'Long Branch',
    state: 'NJ',
    zip: '07740',
    lat: 40.3043,
    lng: -73.9924,
    corridor: 'Pier Village, Broadway, West End & Monmouth Medical Corridor',
  },
  'keyport-aberdeen-matawan-nj': {
    city: 'Keyport',
    state: 'NJ',
    zip: '07735',
    lat: 40.4328,
    lng: -74.2054,
    corridor: 'Route 35, Route 36, Route 34 & GSP Exit 117 Bayshore Gateway',
  },
  'colts-neck-marlboro-nj': {
    city: 'Colts Neck',
    state: 'NJ',
    zip: '07722',
    lat: 40.2923,
    lng: -74.1835,
    corridor: 'Route 34, Route 18, Route 9 & County Route 537',
  },
  'asbury-park-ocean-township-nj': {
    city: 'Asbury Park',
    state: 'NJ',
    zip: '07712',
    lat: 40.2204,
    lng: -74.0121,
    corridor: 'Cookman Avenue, Boardwalk, Route 35 & Route 66 Oakhurst',
  },
  'freehold-nj': {
    city: 'Freehold',
    state: 'NJ',
    zip: '07728',
    lat: 40.2601,
    lng: -74.2738,
    corridor: 'Main Street Freehold, Route 9 & Route 33',
  },
  'belmar-wall-nj': {
    city: 'Belmar',
    state: 'NJ',
    zip: '07719',
    lat: 40.1784,
    lng: -74.0218,
    corridor: 'Main Street Belmar, Route 35, Route 138 & Wall Township',
  },
  // Ring 3 (15–25 Miles) Atlantic Highlands Extended Circumference Hubs
  'freehold-manalapan-nj': {
    city: 'Freehold',
    state: 'NJ',
    zip: '07728',
    lat: 40.2601,
    lng: -74.2738,
    corridor: 'Route 9, Route 33, Main Street Freehold & Manalapan Corridor',
  },
  'belmar-wall-manasquan-nj': {
    city: 'Belmar',
    state: 'NJ',
    zip: '07719',
    lat: 40.1637,
    lng: -74.0496,
    corridor: 'Main Street Belmar, Route 35, Route 34, Route 138, Wall Township & Manasquan',
  },
  'howell-nj': {
    city: 'Howell',
    state: 'NJ',
    zip: '07731',
    lat: 40.1562,
    lng: -74.2193,
    corridor: 'Route 9, I-195, Route 33, Aldrich Road & Ramtown Corridor',
  },
  'old-bridge-sayreville-nj': {
    city: 'Old Bridge',
    state: 'NJ',
    zip: '08857',
    lat: 40.4148,
    lng: -74.3654,
    corridor: 'Route 9, Route 18, Route 35, Sayreville & South Amboy Bayshore',
  },
  'woodbridge-edison-nj': {
    city: 'Edison',
    state: 'NJ',
    zip: '08817',
    lat: 40.5187,
    lng: -74.4121,
    corridor: 'Route 1, Route 9, Metropark, Raritan Center, Woodbridge & Metuchen',
  },
  'east-brunswick-new-brunswick-nj': {
    city: 'East Brunswick',
    state: 'NJ',
    zip: '08816',
    lat: 40.4582,
    lng: -74.4320,
    corridor: 'Route 18, NJ Turnpike Exit 9, George Street & RWJ/Rutgers Corridor',
  },
  'point-pleasant-brick-nj': {
    city: 'Point Pleasant',
    state: 'NJ',
    zip: '08742',
    lat: 40.0832,
    lng: -74.0682,
    corridor: 'Route 70, Route 88, Bridge Avenue, Brick Blvd & Manasquan Inlet',
  },
  'staten-island-ny': {
    city: 'Staten Island',
    state: 'NY',
    zip: '10312',
    lat: 40.5450,
    lng: -74.1780,
    corridor: 'Hylan Blvd, Amboy Road, Victory Blvd, Tottenville, Great Kills & St. George',
  },
  // South Florida 20-Mile Delray Beach Circumference Hubs
  'delray-beach-fl': {
    city: 'Delray Beach',
    state: 'FL',
    zip: '33445',
    lat: 26.4465,
    lng: -80.0956,
    corridor: '2235 Spring Harbor Drive, Atlantic Avenue, Linton Blvd & Pineapple Grove',
  },
  'highland-beach-gulf-stream-fl': {
    city: 'Highland Beach',
    state: 'FL',
    zip: '33487',
    lat: 26.3998,
    lng: -80.0664,
    corridor: 'South Ocean Blvd (A1A), Gulf Stream & Intracoastal Barrier Island',
  },
  'west-delray-kings-point-fl': {
    city: 'Delray Beach',
    state: 'FL',
    zip: '33446',
    lat: 26.4618,
    lng: -80.1619,
    corridor: 'West Atlantic Avenue, Jog Road, Lyons Road, Delray Marketplace & Turnpike Exit 81',
  },
  'boynton-beach-fl': {
    city: 'Boynton Beach',
    state: 'FL',
    zip: '33435',
    lat: 26.5254,
    lng: -80.0664,
    corridor: 'Boynton Beach Blvd, Federal Highway (US-1), Congress Ave, Boynton Harbor & I-95 Exit 57',
  },
  'boca-raton-fl': {
    city: 'Boca Raton',
    state: 'FL',
    zip: '33432',
    lat: 26.3683,
    lng: -80.1289,
    corridor: 'Mizner Park, Glades Road, Palmetto Park Road, Town Center, BRiC & Federal Highway',
  },
  'ocean-ridge-briny-breezes-manalapan-fl': {
    city: 'Ocean Ridge',
    state: 'FL',
    zip: '33435',
    lat: 26.5867,
    lng: -80.052,
    corridor: 'Ocean Avenue (A1A), Lantana Road, Plaza del Mar & Intracoastal Corridor',
  },
  'deerfield-beach-lighthouse-point-fl': {
    city: 'Deerfield Beach',
    state: 'FL',
    zip: '33441',
    lat: 26.3184,
    lng: -80.0998,
    corridor: 'Hillsboro Blvd, Federal Highway (US-1), I-95 Exit 42 & Deerfield Pier Corridor',
  },
  'lake-worth-beach-greenacres-fl': {
    city: 'Lake Worth Beach',
    state: 'FL',
    zip: '33460',
    lat: 26.6168,
    lng: -80.057,
    corridor: 'Lake Avenue, Lucerne Avenue, Dixie Highway, Jog Road & Lake Worth Pier',
  },
  'coral-springs-parkland-fl': {
    city: 'Coral Springs',
    state: 'FL',
    zip: '33076',
    lat: 26.3101,
    lng: -80.2373,
    corridor: 'University Drive, Sample Road, Sawgrass Expressway & Holmberg Road',
  },
  'wellington-royal-palm-beach-fl': {
    city: 'Wellington',
    state: 'FL',
    zip: '33414',
    lat: 26.6618,
    lng: -80.2414,
    corridor: 'Forest Hill Blvd, Southern Blvd, State Road 7 (US-441) & Equestrian Corridor',
  },
  'pompano-beach-coconut-creek-fl': {
    city: 'Pompano Beach',
    state: 'FL',
    zip: '33062',
    lat: 26.2379,
    lng: -80.1248,
    corridor: 'Atlantic Blvd, Promenade at Coconut Creek, Lyons Road, Fishing Village & I-95',
  },
  'west-palm-beach-palm-beach-fl': {
    city: 'West Palm Beach',
    state: 'FL',
    zip: '33401',
    lat: 26.7153,
    lng: -80.0534,
    corridor: 'Clematis Street, CityPlace, Worth Avenue, Okeechobee Blvd & Wall Street South',
  },
}

export function getHeroImage(key: ImageManifestKey): ImageManifestEntry & {
  webpPath: string
  smallWebpPath: string
  width: number
  height: number
  geo: { city: string; state: string; zip: string; lat: number; lng: number; corridor: string }
} {
  const entry = IMAGE_MANIFEST[key]
  const geo = GEO_COORDS[entry.geoHub] || GEO_COORDS['atlantic-highlands-nj']
  return {
    ...entry,
    webpPath: entry.publicPath.replace(/\.jpg$/i, '.webp'),
    smallWebpPath: entry.publicPath.replace(/\.jpg$/i, '-sm.webp'),
    width: 1280,
    height: 720,
    geo,
  }
}

export function buildImageObjectSchema(
  key: ImageManifestKey,
  pageUrl?: string,
  idSuffix = '#primaryimage',
) {
  const img = getHeroImage(key)
  const resolvedPageUrl = pageUrl || `${SITE_URL}${img.pagePath === '/' ? '' : img.pagePath}`
  const fullImgUrl = `${SITE_URL}${img.publicPath}`

  return {
    '@type': 'ImageObject',
    '@id': `${resolvedPageUrl}${idSuffix}`,
    url: fullImgUrl,
    contentUrl: fullImgUrl,
    width: img.width,
    height: img.height,
    caption: img.title,
    creator: {
      '@type': 'Organization',
      name: 'Lion Heart Advertising',
    },
    creditText: 'Lion Heart Advertising',
    copyrightNotice: '© 2009–2026 Lion Heart Advertising',
    license: `${SITE_URL}/terms#image-license`,
    acquireLicensePage: `${SITE_URL}/contact`,
    contentLocation: {
      '@type': 'Place',
      name: `${img.geo.city}, ${img.geo.state} ${img.geo.zip}`,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: img.geo.lat,
        longitude: img.geo.lng,
      },
    },
  }
}
