import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import {
  leadSubmissionSchema,
  scoreLeadQuality,
  calculateCommission,
  getPartner,
  type Lead,
} from '@/lib/affiliate'
import { saveLead, getAllLeads } from '@/lib/leads-store'

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const parsed = leadSubmissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const data = parsed.data
  const score = scoreLeadQuality({
    budgetRange: data.budgetRange,
    phone: data.phone,
    message: data.message,
  })

  let commission = 0
  const partner = data.partnerSlug ? getPartner(data.partnerSlug) : null
  if (partner) {
    commission = calculateCommission(partner, score)
  }

  const lead: Lead = {
    id: crypto.randomUUID(),
    referralId: data.referralId ?? null,
    partnerSlug: data.partnerSlug ?? null,
    vertical: data.vertical,
    name: data.name,
    email: data.email,
    phone: data.phone,
    budgetRange: data.budgetRange,
    location: data.location,
    message: data.message,
    qualityScore: score,
    status: score >= 70 ? 'qualified' : 'new',
    commissionEarned: commission,
    createdAt: new Date().toISOString(),
  }

  await saveLead(lead)

  if (partner) {
    await sendPartnerNotification(partner, lead, score, commission)
  }

  return NextResponse.json(
    {
      success: true,
      leadId: lead.id,
      score,
      commission,
    },
    { status: 201 }
  )
}

export async function GET() {
  const leads = await getAllLeads()
  return NextResponse.json({ leads }, { status: 200 })
}

async function sendPartnerNotification(
  partner: { name: string; contactEmail: string },
  lead: Lead,
  score: number,
  commission: number
) {
  const apiKey = process.env.RESEND_API_KEY
  const scoreBadgeColor = score >= 70 ? '#22c55e' : score >= 40 ? '#eab308' : '#ef4444'

  const htmlBody = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background: #0a0a0f; color: #f5f5f5; padding: 40px; max-width: 600px; margin: 0 auto;">
      <div style="border-bottom: 2px solid #f59e0b; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #f59e0b; font-size: 24px; margin: 0;">Pinnacle Estates</h1>
        <p style="color: #a1a1aa; margin: 5px 0 0;">New Lead Notification</p>
      </div>
      <div style="background: #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
          <span style="background: ${scoreBadgeColor}; color: #0a0a0f; font-weight: bold; padding: 4px 12px; border-radius: 20px; font-size: 14px;">Score: ${score}/100</span>
          <span style="color: #a1a1aa; font-size: 14px;">${lead.vertical.toUpperCase()}</span>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="color: #a1a1aa; padding: 8px 0; width: 120px;">Name</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.name}</td></tr>
          <tr><td style="color: #a1a1aa; padding: 8px 0;">Email</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.email}</td></tr>
          <tr><td style="color: #a1a1aa; padding: 8px 0;">Phone</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.phone || '—'}</td></tr>
          <tr><td style="color: #a1a1aa; padding: 8px 0;">Budget</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.budgetRange || '—'}</td></tr>
          <tr><td style="color: #a1a1aa; padding: 8px 0;">Location</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.location || '—'}</td></tr>
          <tr><td style="color: #a1a1aa; padding: 8px 0;">Message</td><td style="color: #f5f5f5; padding: 8px 0;">${lead.message || '—'}</td></tr>
        </table>
      </div>
      <div style="background: #1a1a2e; border-radius: 12px; padding: 24px;">
        <p style="margin: 0; color: #f59e0b; font-size: 18px; font-weight: bold;">Commission: €${commission.toLocaleString()}</p>
        <p style="margin: 8px 0 0; color: #a1a1aa; font-size: 13px;">Lead ID: ${lead.id}</p>
      </div>
      <p style="color: #52525b; font-size: 12px; margin-top: 30px; text-align: center;">
        This is an automated notification from Pinnacle Estates Lead Attribution System.
      </p>
    </div>
  `

  if (!apiKey) {
    console.log('[Pinnacle Leads] Email notification (RESEND_API_KEY not set):')
    console.log(`  To: ${partner.contactEmail}`)
    console.log(`  Subject: [Pinnacle Estates] New ${lead.vertical} Lead — Score ${score}/100`)
    console.log(`  Partner: ${partner.name}`)
    console.log(`  Commission: €${commission}`)
    return
  }

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'leads@pinnacle-estates.com',
        to: partner.contactEmail,
        subject: `[Pinnacle Estates] New ${lead.vertical} Lead — Score ${score}/100`,
        html: htmlBody,
      }),
    })
  } catch (err) {
    console.error('[Pinnacle Leads] Failed to send email notification:', err)
  }
}
