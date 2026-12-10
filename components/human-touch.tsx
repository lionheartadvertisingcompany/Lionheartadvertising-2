const services = [
  {
    num: '01',
    title: 'Authority Link Building & Digital PR',
    body: 'Genuine local media relationships, AP-style press syndication, and earned backlinks: the trust signals AI still cannot fake. This is where your reclaimed retainer budget compounds.',
  },
  {
    num: '02',
    title: 'Human-Led Brand & Local Storytelling',
    body: 'Clear commercial video, field photography, and community credibility that turn local attention into direct phone calls. Real crews, real results, real local reputation.',
  },
]

export function HumanTouch() {
  return (
    <section className="lh-section-tint">
      <div className="lh-wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="lh-eyebrow">06 · WHERE HUMANS STILL WIN</p>
            <h2 className="lh-h2">
              Automate the machine work. Invest in the human work.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263b50]">
              Clean code and fast response are table stakes now. Lasting market advantage still comes from local reputation and real relationships, the two things worth paying humans for.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[#071a2f]/18">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="grid grid-cols-1 gap-2 border-b border-[#071a2f]/14 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f] sm:col-span-2 sm:pt-1">
                    {service.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-extrabold tracking-tight text-[#071a2f]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#263b50]">
                      {service.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-md border border-[#071a2f]/18 bg-white">
              <img
                src="/engine-visual.webp"
                alt="Diagram of Lion Heart Advertising's automated SEO, AEO, and AI Voice engine supporting human-led Digital PR and local brand trust"
                width={960}
                height={960}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
