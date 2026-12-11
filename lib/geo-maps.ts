export interface GeoServiceMap {
  id: string
  region: 'NJ' | 'FL'
  title: string
  eyebrow: string
  heading: string
  address: string
  coverageSummary: string
  embedUrl: string
  viewerUrl: string
  gbpUrl: string
  accent: 'blue' | 'orange'
}

export const NJ_GEO_MAP: GeoServiceMap = {
  id: '1mjvkEeH3jzljUjZk6sDFCTrSQ3MeUbs',
  region: 'NJ',
  title: 'Lion Heart Advertising: Atlantic Highlands, NJ 20-Mile SEO, AEO & GEO Service Area Map',
  eyebrow: 'NEW JERSEY HQ // 4 RINGS + 16 TOWN PINS',
  heading: 'Atlantic Highlands, NJ 20-Mile Service-Area Map',
  address: '66 West Washington Ave, Atlantic Highlands, NJ 07716',
  coverageSummary:
    'Interactive Google My Maps territory anchored at our Atlantic Highlands headquarters: mapping 5, 10, 15, and 20-mile geodesic rings across Highlands, Middletown, Rumson, Fair Haven, Red Bank, Holmdel, Hazlet, Long Branch, Keyport, Colts Neck, and Asbury Park.',
  embedUrl:
    'https://www.google.com/maps/d/embed?mid=1mjvkEeH3jzljUjZk6sDFCTrSQ3MeUbs&ehbc=2E312F',
  viewerUrl:
    'https://www.google.com/maps/d/viewer?mid=1mjvkEeH3jzljUjZk6sDFCTrSQ3MeUbs',
  gbpUrl: 'https://www.google.com/maps?cid=16598263531711260387',
  accent: 'blue',
}

export const FL_GEO_MAP: GeoServiceMap = {
  id: '1bpZbJYYXz6lrbeynUM4rAiP52XuW0sA',
  region: 'FL',
  title: 'Lion Heart Advertising: Delray Beach, FL 20-Mile SEO, AEO & GEO Service Area Map',
  eyebrow: 'SOUTH FLORIDA HUB // 4 RINGS + 12 TOWN PINS',
  heading: 'Delray Beach, FL 20-Mile Service-Area Map',
  address: '2235 Spring Harbor Drive, Delray Beach, FL 33445',
  coverageSummary:
    'Interactive Google My Maps territory anchored at our Delray Beach regional hub: mapping 5, 10, 15, and 20-mile geodesic rings across Highland Beach, Boca Raton, Boynton Beach, Deerfield Beach, Lake Worth Beach, Parkland, Coral Springs, Wellington, Pompano Beach, and West Palm Beach.',
  embedUrl:
    'https://www.google.com/maps/d/embed?mid=1bpZbJYYXz6lrbeynUM4rAiP52XuW0sA&ehbc=2E312F',
  viewerUrl:
    'https://www.google.com/maps/d/viewer?mid=1bpZbJYYXz6lrbeynUM4rAiP52XuW0sA',
  gbpUrl: 'https://www.google.com/maps?cid=10573428901201471003',
  accent: 'orange',
}
