import { NextRequest, NextResponse } from 'next/server'
import { partnerSlugSchema, getPartner } from '@/lib/affiliate'
import { saveReferral } from '@/lib/leads-store'
import crypto from 'crypto'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const partnerParam = searchParams.get('partner')
  const dest = searchParams.get('dest')
  const page = searchParams.get('page') || '/'

  if (!partnerParam || !dest) {
    return NextResponse.json(
      { error: 'Missing partner or dest parameter' },
      { status: 400 }
    )
  }

  const parsed = partnerSlugSchema.safeParse(partnerParam)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Unknown partner slug' },
      { status: 400 }
    )
  }

  const partner = getPartner(parsed.data)
  if (!partner) {
    return NextResponse.json(
      { error: 'Partner not found or inactive' },
      { status: 400 }
    )
  }

  let destUrl: URL
  try {
    destUrl = new URL(dest)
  } catch {
    return NextResponse.json(
      { error: 'Invalid destination URL' },
      { status: 400 }
    )
  }

  const partnerDomain = new URL(partner.url).hostname
  if (destUrl.hostname !== partnerDomain) {
    return NextResponse.json(
      { error: 'Destination domain does not match partner registration' },
      { status: 400 }
    )
  }

  const referralId = crypto.randomUUID()
  await saveReferral({
    id: referralId,
    partnerSlug: parsed.data,
    sourcePage: page,
    createdAt: new Date().toISOString(),
  })

  const cookieValue = JSON.stringify({
    referralId,
    partnerSlug: parsed.data,
  })

  const response = NextResponse.redirect(destUrl.toString(), 302)
  response.cookies.set('pinnacle_ref', cookieValue, {
    httpOnly: false,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/',
  })

  return response
}
