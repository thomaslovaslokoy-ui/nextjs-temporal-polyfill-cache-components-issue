import { z } from 'zod'

export const partnerSlugs = [
  'sothebys',
  'christies',
  'knightfrank',
  'savills',
  'elliman',
  'quintessentially',
  'velocityblack',
  'inspiredlifestyles',
  'netjets',
  'lurssen',
] as const

export type PartnerSlug = (typeof partnerSlugs)[number]

export const partnerSlugSchema = z.enum(partnerSlugs)

export const leadVerticals = [
  'real-estate',
  'yacht',
  'aviation',
  'automobile',
  'banking',
  'general',
] as const

export type LeadVertical = (typeof leadVerticals)[number]

export const leadVerticalSchema = z.enum(leadVerticals)

export type LeadStatus = 'new' | 'qualified' | 'contacted' | 'converted' | 'rejected'

export type CommissionType = 'cpl' | 'revenue_share'

export interface Partner {
  slug: PartnerSlug
  name: string
  url: string
  vertical: LeadVertical | 'concierge'
  commissionType: CommissionType
  commissionValue: number
  contactEmail: string
  active: boolean
}

export interface Referral {
  id: string
  partnerSlug: PartnerSlug
  sourcePage: string
  createdAt: string
}

export interface Lead {
  id: string
  referralId: string | null
  partnerSlug: PartnerSlug | null
  vertical: LeadVertical
  name: string
  email: string
  phone: string
  budgetRange: string
  location: string
  message: string
  qualityScore: number
  status: LeadStatus
  commissionEarned: number
  createdAt: string
}

export const PARTNERS: Partner[] = [
  {
    slug: 'sothebys',
    name: "Sotheby's International Realty",
    url: 'https://www.sothebysrealty.com',
    vertical: 'real-estate',
    commissionType: 'cpl',
    commissionValue: 2000,
    contactEmail: 'affiliate@sothebysrealty.com',
    active: true,
  },
  {
    slug: 'christies',
    name: "Christie's International Real Estate",
    url: 'https://www.christiesrealestate.com',
    vertical: 'real-estate',
    commissionType: 'cpl',
    commissionValue: 1800,
    contactEmail: 'referrals@christiesrealestate.com',
    active: true,
  },
  {
    slug: 'knightfrank',
    name: 'Knight Frank',
    url: 'https://www.knightfrank.com',
    vertical: 'real-estate',
    commissionType: 'cpl',
    commissionValue: 1500,
    contactEmail: 'referrals@knightfrank.com',
    active: true,
  },
  {
    slug: 'savills',
    name: 'Savills',
    url: 'https://www.savills.com',
    vertical: 'real-estate',
    commissionType: 'cpl',
    commissionValue: 1200,
    contactEmail: 'referrals@savills.com',
    active: true,
  },
  {
    slug: 'elliman',
    name: 'Douglas Elliman',
    url: 'https://www.elliman.com',
    vertical: 'real-estate',
    commissionType: 'cpl',
    commissionValue: 1000,
    contactEmail: 'referrals@elliman.com',
    active: true,
  },
  {
    slug: 'quintessentially',
    name: 'Quintessentially',
    url: 'https://www.quintessentially.com',
    vertical: 'concierge',
    commissionType: 'cpl',
    commissionValue: 500,
    contactEmail: 'partnerships@quintessentially.com',
    active: true,
  },
  {
    slug: 'velocityblack',
    name: 'Velocity Black',
    url: 'https://www.velocityblack.com',
    vertical: 'concierge',
    commissionType: 'cpl',
    commissionValue: 400,
    contactEmail: 'partnerships@velocityblack.com',
    active: true,
  },
  {
    slug: 'inspiredlifestyles',
    name: 'Inspired Lifestyles',
    url: 'https://www.inspiredlifestyles.com',
    vertical: 'concierge',
    commissionType: 'cpl',
    commissionValue: 350,
    contactEmail: 'referrals@inspiredlifestyles.com',
    active: true,
  },
  {
    slug: 'netjets',
    name: 'NetJets',
    url: 'https://www.netjets.com',
    vertical: 'aviation',
    commissionType: 'revenue_share',
    commissionValue: 1.5,
    contactEmail: 'partnerships@netjets.com',
    active: true,
  },
  {
    slug: 'lurssen',
    name: 'Lürssen Yachts',
    url: 'https://www.lurssen.com',
    vertical: 'yacht',
    commissionType: 'revenue_share',
    commissionValue: 1.0,
    contactEmail: 'referrals@lurssen.com',
    active: true,
  },
]

export function getPartner(slug: PartnerSlug): Partner | undefined {
  return PARTNERS.find((p) => p.slug === slug && p.active)
}

export function scoreLeadQuality(lead: Pick<Lead, 'budgetRange' | 'phone' | 'message'>): number {
  let score = 30
  if (lead.phone && lead.phone.length > 7) score += 20
  if (lead.budgetRange && lead.budgetRange !== '') score += 20
  if (lead.message && lead.message.length > 80) score += 20
  if (
    ['10M+', '5M–10M', '25M+'].some((b) =>
      lead.budgetRange?.includes(b)
    )
  )
    score += 10
  return Math.min(score, 100)
}

export function calculateCommission(partner: Partner, leadScore: number): number {
  if (partner.commissionType === 'cpl') {
    if (leadScore >= 70) return partner.commissionValue
    if (leadScore >= 40) return Math.round(partner.commissionValue * 0.5)
    return 0
  }
  return 0
}

export const leadSubmissionSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional().default(''),
  budgetRange: z.string().optional().default(''),
  location: z.string().optional().default(''),
  message: z.string().optional().default(''),
  vertical: leadVerticalSchema.optional().default('general'),
  partnerSlug: partnerSlugSchema.nullable().optional().default(null),
  referralId: z.string().nullable().optional().default(null),
})

export type LeadSubmission = z.infer<typeof leadSubmissionSchema>
