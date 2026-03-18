import { promises as fs } from 'fs'
import { Referral, Lead, LeadStatus } from './affiliate'

const LEADS_PATH = '/tmp/pinnacle-leads.json'
const REFERRALS_PATH = '/tmp/pinnacle-referrals.json'

const leadsMemory = new Map<string, Lead>()
const referralsMemory = new Map<string, Referral>()

async function readJsonFile<T>(path: string): Promise<T[]> {
  try {
    const data = await fs.readFile(path, 'utf-8')
    return JSON.parse(data) as T[]
  } catch {
    return []
  }
}

async function writeJsonFile<T>(path: string, data: T[]): Promise<void> {
  try {
    await fs.writeFile(path, JSON.stringify(data, null, 2), 'utf-8')
  } catch {
    // silent fallback — in-memory store is the backup
  }
}

export async function saveReferral(referral: Referral): Promise<void> {
  referralsMemory.set(referral.id, referral)
  try {
    const existing = await readJsonFile<Referral>(REFERRALS_PATH)
    existing.push(referral)
    await writeJsonFile(REFERRALS_PATH, existing)
  } catch {
    // in-memory fallback already saved
  }
}

export async function getReferral(id: string): Promise<Referral | null> {
  if (referralsMemory.has(id)) return referralsMemory.get(id)!
  try {
    const all = await readJsonFile<Referral>(REFERRALS_PATH)
    const found = all.find((r) => r.id === id)
    if (found) referralsMemory.set(found.id, found)
    return found ?? null
  } catch {
    return null
  }
}

export async function saveLead(lead: Lead): Promise<void> {
  leadsMemory.set(lead.id, lead)
  try {
    const existing = await readJsonFile<Lead>(LEADS_PATH)
    existing.push(lead)
    await writeJsonFile(LEADS_PATH, existing)
  } catch {
    // in-memory fallback already saved
  }
}

export async function getAllLeads(): Promise<Lead[]> {
  try {
    const fileleads = await readJsonFile<Lead>(LEADS_PATH)
    for (const lead of fileleads) {
      leadsMemory.set(lead.id, lead)
    }
  } catch {
    // use in-memory only
  }
  return Array.from(leadsMemory.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  const leads = await getAllLeads()
  const lead = leads.find((l) => l.id === id)
  if (!lead) return

  lead.status = status
  leadsMemory.set(id, lead)

  try {
    await writeJsonFile(LEADS_PATH, Array.from(leadsMemory.values()))
  } catch {
    // in-memory fallback
  }
}
