import Link from 'next/link'

export interface MeshLink {
  href: string
  title: string
  tag: string
  description?: string
}

interface InterlinkMeshProps {
  eyebrow: string
  heading: string
  links: MeshLink[]
  columns?: 2 | 3
}

export function InterlinkMesh({
  eyebrow,
  heading,
  links,
  columns = 3,
}: InterlinkMeshProps) {
  if (!links.length) return null

  return (
    <section className="lh-section-tint">
      <div className="lh-wrap">
        <p className="lh-eyebrow">{eyebrow}</p>
        <h2 className="lh-h2">{heading}</h2>
        <div
          className={
            columns === 2
              ? 'mt-8 grid gap-5 md:grid-cols-2'
              : 'mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="lh-card lh-card-hover flex flex-col justify-between p-6"
            >
              <div>
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8c742b]">
                  {item.tag}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#071a2f]">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[#3f5368]">
                    {item.description}
                  </p>
                )}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0504aa]">
                Explore Guide <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
