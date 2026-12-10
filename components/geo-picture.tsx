import { getHeroImage, type ImageManifestKey } from '@/lib/hero-images'

interface GeoPictureProps {
  imageKey: ImageManifestKey
  className?: string
  sizes?: string
  priority?: boolean
}

export function GeoPicture({
  imageKey,
  className,
  sizes = '100vw',
  priority = false,
}: GeoPictureProps) {
  const img = getHeroImage(imageKey)

  if (priority) {
    return (
      <img
        src={img.webpPath}
        srcSet={`${img.smallWebpPath} 640w, ${img.webpPath} 1280w`}
        sizes={sizes}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className={className}
      />
    )
  }

  return (
    <img
      src={img.smallWebpPath}
      alt={img.alt}
      width={640}
      height={360}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
