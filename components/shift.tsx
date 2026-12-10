const leaks = [
  {
    num: '01',
    title: 'Endless $5K–$15K Agency Retainers',
    body: 'Paying senior agency rates in Red Bank or Boca Raton for repetitive technical upkeep that modern software handles cleanly.',
  },
  {
    num: '02',
    title: 'Missed After-Hours Phone Calls',
    body: 'Spending money to drive high-intent traffic only to send 35% of inbound phone leads straight to voicemail after 5:00 PM.',
  },
  {
    num: '03',
    title: '2015 SEO Tunnel Vision',
    body: 'Optimizing slow WordPress templates while ChatGPT, Perplexity, and Google AI Overviews become how local buyers choose who to call.',
  },
]

export function Shift() {
  return (
    <section id="shift" className="lh-section-tint">
      <div className="lh-wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="lh-eyebrow">01 · THE HONEST TRUTH</p>
            <h2 className="lh-h2">Most local marketing budgets are quietly set on fire.</h2>
            <p className="mt-4 text-base leading-relaxed text-[#263b50]">
              Legacy agencies bill month after month for repetitive technical maintenance that AI now handles faster and cleaner. Fragmented SaaS tools charge steep subscriptions for dashboards owners barely open.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#263b50]">
              Build the technical foundation cleanly once, automate 24/7 inbound call capture, and keep the margin.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[#071a2f]/18">
              {leaks.map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 gap-2 border-b border-[#071a2f]/14 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#7a631f] sm:col-span-2 sm:pt-1">
                    LEAK {item.num}
                  </p>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-bold tracking-tight text-[#071a2f]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#33485c]">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-l-4 border-[#ec7834] bg-[#071a2f] p-6 text-white sm:p-7">
              <p className="lh-eyebrow-gold">THE LION HEART ARCHITECTURE</p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white">
                Built Once, Automated Continuously, With 100% Client Ownership.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                A sub-second Next.js site with connected SEO, AEO, GEO, and AIO structure paired with a 24/7 bilingual AI Voice Receptionist and under-60-second missed-call SMS rescue, starting at $499/month, month-to-month.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
