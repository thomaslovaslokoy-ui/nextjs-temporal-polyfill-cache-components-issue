import Link from 'next/link'

const brokers = [
  {
    name: "Sotheby's International Realty",
    href: '/api/referral?partner=sothebys&dest=https://www.sothebysrealty.com&page=footer',
  },
  {
    name: "Christie's International Real Estate",
    href: '/api/referral?partner=christies&dest=https://www.christiesrealestate.com&page=footer',
  },
  {
    name: 'Knight Frank',
    href: '/api/referral?partner=knightfrank&dest=https://www.knightfrank.com&page=footer',
  },
  {
    name: 'Savills',
    href: '/api/referral?partner=savills&dest=https://www.savills.com&page=footer',
  },
  {
    name: 'Douglas Elliman',
    href: '/api/referral?partner=elliman&dest=https://www.elliman.com&page=footer',
  },
]

const concierge = [
  {
    name: 'Quintessentially',
    href: '/api/referral?partner=quintessentially&dest=https://www.quintessentially.com&page=footer',
  },
  {
    name: 'Velocity Black',
    href: '/api/referral?partner=velocityblack&dest=https://www.velocityblack.com&page=footer',
  },
  {
    name: 'Inspired Lifestyles',
    href: '/api/referral?partner=inspiredlifestyles&dest=https://www.inspiredlifestyles.com&page=footer',
  },
]

const lifestyle = [
  {
    name: 'NetJets',
    href: '/api/referral?partner=netjets&dest=https://www.netjets.com&page=footer',
  },
  {
    name: 'Lürssen Yachts',
    href: '/api/referral?partner=lurssen&dest=https://www.lurssen.com&page=footer',
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#f5f5f5]/10 bg-[#0a0a0f] text-[#f5f5f5]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold text-[#f59e0b]">Pinnacle Estates</h3>
            <p className="text-sm text-[#a1a1aa]">
              Curating the world&apos;s finest properties and lifestyle experiences for
              discerning clients.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#f5f5f5]/60">
              Premier Brokerages
            </h4>
            <ul className="space-y-2">
              {brokers.map((b) => (
                <li key={b.name}>
                  <a
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
                  >
                    {b.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#f5f5f5]/60">
              Concierge Partners
            </h4>
            <ul className="space-y-2">
              {concierge.map((c) => (
                <li key={c.name}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="mb-4 mt-8 text-sm font-semibold uppercase tracking-wider text-[#f5f5f5]/60">
              Aviation &amp; Yacht
            </h4>
            <ul className="space-y-2">
              {lifestyle.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#f5f5f5]/60">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#f5f5f5]/10 pt-8 text-center">
          <p className="text-xs text-[#52525b]">
            &copy; {new Date().getFullYear()} Pinnacle Estates. All rights reserved. Some links on
            this site are affiliate links.{' '}
            <Link href="/affiliate-disclosure" className="underline hover:text-[#f59e0b]">
              Learn more
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
