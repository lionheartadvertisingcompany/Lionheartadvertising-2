export interface SocialProfile {
  label: string
  href: string
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/lion-heart-advertising' },
  { label: 'YouTube', href: 'https://www.youtube.com/@LionHeartAdvertising' },
  { label: 'Instagram', href: 'https://www.instagram.com/lionheartadvertisingcom/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@lionheartadvertising' },
  { label: 'Threads', href: 'https://www.threads.com/@lionheartadvertisingcom' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61582604911477' },
  { label: 'X (Twitter)', href: 'https://x.com/peterdimaira' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/lionheartadvertisingcompany/' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/lionheartadvertisi.bsky.social' },
  { label: 'Reddit', href: 'https://www.reddit.com/user/No_Bumblebee8492/' },
  { label: 'Tumblr', href: 'https://www.tumblr.com/lionheartadvertising' },
  { label: 'Blogger', href: 'https://lionheartadvertising.blogspot.com/' },
]

export const ENTITY_SAME_AS: string[] = [
  'https://www.google.com/maps?cid=16598263531711260387',
  'https://www.google.com/maps/place/Lion+Heart+Advertising/data=!4m2!3m1!1s0x0:0xe658e0bd9ff866e3',
  'https://www.google.com/maps?cid=10573428901201471003',
  'https://www.google.com/maps/place/Lion+Heart+Advertising/data=!4m2!3m1!1s0x0:0x92bc5d90b1f6661b',
  'https://www.prlog.org/13193092-98-4-of-local-service-websites-lack-full-ai-discovery-files-new-benchmark-finds.html',
  ...SOCIAL_PROFILES.map((p) => p.href),
]
