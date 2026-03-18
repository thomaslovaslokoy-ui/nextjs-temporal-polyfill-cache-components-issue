import { Metadata } from 'next'
import Link from 'next/link'
import { PARTNERS } from '@/lib/affiliate'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure — Pinnacle Estates',
  description:
    'Pinnacle Estates affiliate disclosure: transparency about our partner relationships, commission structures, and editorial independence.',
}

export default function AffiliateDisclosurePage() {
  const cplPartners = PARTNERS.filter((p) => p.commissionType === 'cpl')
  const revSharePartners = PARTNERS.filter((p) => p.commissionType === 'revenue_share')

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5]">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-[#a1a1aa] transition-colors hover:text-[#f59e0b]"
        >
          &larr; Back to Pinnacle Estates
        </Link>

        <h1 className="mb-2 text-3xl font-bold text-[#f59e0b]">Affiliate Disclosure</h1>
        <p className="mb-10 text-sm text-[#a1a1aa]">Last updated: March 2026</p>

        <div className="space-y-10 text-sm leading-relaxed text-[#d4d4d8]">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">
              What Is Affiliate Marketing?
            </h2>
            <p>
              Pinnacle Estates participates in affiliate and referral partnerships with select luxury
              brands and service providers. When you click certain links on our site and
              subsequently engage with one of our partners, Pinnacle Estates may receive a
              commission or referral fee. This helps us maintain and improve our platform at no
              additional cost to you.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">Our Partners</h2>
            <p className="mb-4">
              We maintain affiliate and referral relationships with the following partners:
            </p>

            <h3 className="mb-2 text-sm font-semibold text-[#f59e0b]">
              Cost-Per-Lead (CPL) Partners
            </h3>
            <p className="mb-3 text-[#a1a1aa]">
              We receive a flat referral fee when a qualified lead is successfully connected with
              these partners.
            </p>
            <ul className="mb-6 space-y-1.5">
              {cplPartners.map((p) => (
                <li key={p.slug} className="flex items-baseline gap-2">
                  <span className="text-[#f59e0b]">&bull;</span>
                  <span>
                    <strong className="text-[#f5f5f5]">{p.name}</strong>
                    <span className="text-[#a1a1aa]">
                      {' '}
                      — {p.vertical === 'concierge' ? 'Concierge Services' : 'Real Estate'}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="mb-2 text-sm font-semibold text-[#f59e0b]">
              Revenue Share Partners
            </h3>
            <p className="mb-3 text-[#a1a1aa]">
              We receive a percentage-based commission on completed transactions facilitated
              through our platform.
            </p>
            <ul className="mb-6 space-y-1.5">
              {revSharePartners.map((p) => (
                <li key={p.slug} className="flex items-baseline gap-2">
                  <span className="text-[#f59e0b]">&bull;</span>
                  <span>
                    <strong className="text-[#f5f5f5]">{p.name}</strong>
                    <span className="text-[#a1a1aa]">
                      {' '}
                      — {p.vertical.charAt(0).toUpperCase() + p.vertical.slice(1)} (
                      {p.commissionValue}% revenue share)
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">
              How Commission Is Earned
            </h2>
            <p>
              Our commission structures fall into two categories:
            </p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#f59e0b]">&bull;</span>
                <span>
                  <strong className="text-[#f5f5f5]">Cost-Per-Lead (CPL):</strong> We receive a
                  fixed fee when a user submits a qualified enquiry that is forwarded to a partner.
                  Commission amounts are tiered based on lead quality scoring — higher-quality leads
                  with complete information command full commission, while partial leads receive
                  reduced rates.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[#f59e0b]">&bull;</span>
                <span>
                  <strong className="text-[#f5f5f5]">Revenue Share:</strong> For select partners in
                  aviation and yachting, we receive a small percentage of the final transaction
                  value when a deal closes. This is calculated at the point of conversion and is
                  subject to the partner&apos;s verification.
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">
              Editorial Independence
            </h2>
            <p>
              Our affiliate relationships do not influence our editorial content, property
              selections, or recommendations. All properties, services, and partners featured on
              Pinnacle Estates are selected based on quality, relevance, and value to our clients.
              We are committed to providing honest, unbiased guidance regardless of whether a
              commission is involved.
            </p>
            <p className="mt-3">
              Our editorial team operates independently from our partnerships division. No partner
              can pay for preferential placement or favourable reviews.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">
              FTC Compliance (United States)
            </h2>
            <p>
              In accordance with the Federal Trade Commission&apos;s 16 CFR Part 255 (Guides
              Concerning the Use of Endorsements and Testimonials in Advertising), we disclose that
              Pinnacle Estates receives compensation from certain partners featured on this website.
              Affiliate links on our site are marked with the{' '}
              <code className="rounded bg-[#1a1a2e] px-1.5 py-0.5 text-xs text-[#f59e0b]">
                rel=&quot;sponsored&quot;
              </code>{' '}
              attribute in compliance with search engine guidelines.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">
              UK CAP Code &amp; EU Compliance
            </h2>
            <p>
              For our UK and European audience, this disclosure is made in accordance with the UK
              Code of Non-broadcast Advertising and Direct &amp; Promotional Marketing (CAP Code),
              administered by the Advertising Standards Authority (ASA). We are also compliant with
              EU consumer protection directives regarding transparency of commercial relationships.
              All affiliate content is clearly identified.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[#f5f5f5]">Contact</h2>
            <p>
              If you have questions about our affiliate relationships or this disclosure, please
              contact us at{' '}
              <a
                href="mailto:affiliates@pinnacle-estates.com"
                className="text-[#f59e0b] underline hover:no-underline"
              >
                affiliates@pinnacle-estates.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
