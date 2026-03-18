'use client'

import { useEffect, useState, useCallback } from 'react'
import { Crown } from 'lucide-react'
import type { Lead } from '@/lib/affiliate'
import { PARTNERS } from '@/lib/affiliate'
import { PartnerBarChart, VerticalPieChart, StatusDropdown } from './LeadsChart'

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch('/api/leads')
      const data = await res.json()
      setLeads(data.leads || [])
    } catch {
      // silent
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLeads()
  }, [fetchLeads])

  const handleStatusUpdate = async (id: string, status: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: status as Lead['status'] } : l))
    )
  }

  const totalLeads = leads.length
  const qualifiedLeads = leads.filter((l) => l.qualityScore >= 70).length
  const totalCommission = leads.reduce((sum, l) => sum + l.commissionEarned, 0)
  const convertedLeads = leads.filter((l) => l.status === 'converted').length
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0.0'

  const partnerNameMap = new Map(PARTNERS.map((p) => [p.slug, p.name]))

  function scoreBadge(score: number) {
    if (score >= 70) return 'bg-[#22c55e]/20 text-[#22c55e]'
    if (score >= 40) return 'bg-[#eab308]/20 text-[#eab308]'
    return 'bg-[#ef4444]/20 text-[#ef4444]'
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f5f5f5]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Header */}
        <div className="mb-10 flex items-center gap-3">
          <Crown className="h-8 w-8 text-[#f59e0b]" />
          <div>
            <h1 className="text-2xl font-bold">Pinnacle Intelligence</h1>
            <p className="text-sm text-[#a1a1aa]">Lead Dashboard</p>
          </div>
        </div>

        {/* Note: Add authentication before production deployment */}

        {loading ? (
          <p className="text-[#a1a1aa]">Loading leads...</p>
        ) : (
          <>
            {/* Stats Row */}
            <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: 'Total Leads', value: totalLeads.toString() },
                { label: 'Qualified Leads', value: qualifiedLeads.toString() },
                {
                  label: 'Total Commission',
                  value: `€${totalCommission.toLocaleString()}`,
                },
                { label: 'Conversion Rate', value: `${conversionRate}%` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#f5f5f5]/10 bg-[#1a1a2e] p-5"
                >
                  <p className="text-xs uppercase tracking-wider text-[#a1a1aa]">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-[#f59e0b]">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#f5f5f5]/10 bg-[#1a1a2e] p-6">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  Partner Performance
                </h2>
                <PartnerBarChart leads={leads} />
              </div>
              <div className="rounded-xl border border-[#f5f5f5]/10 bg-[#1a1a2e] p-6">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  Vertical Breakdown
                </h2>
                <VerticalPieChart leads={leads} />
              </div>
            </div>

            {/* Leads Table */}
            <div className="overflow-hidden rounded-xl border border-[#f5f5f5]/10 bg-[#1a1a2e]">
              <div className="p-6 pb-0">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[#a1a1aa]">
                  All Leads
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="mt-4 w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#f5f5f5]/10 text-left text-xs uppercase tracking-wider text-[#a1a1aa]">
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Email</th>
                      <th className="px-6 py-3">Vertical</th>
                      <th className="px-6 py-3">Partner</th>
                      <th className="px-6 py-3">Score</th>
                      <th className="px-6 py-3">Commission</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-6 py-8 text-center text-[#52525b]">
                          No leads yet. They will appear here once submitted.
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="border-b border-[#f5f5f5]/5 hover:bg-[#f5f5f5]/[0.02]"
                        >
                          <td className="whitespace-nowrap px-6 py-3 text-[#a1a1aa]">
                            {new Date(lead.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-3">{lead.name}</td>
                          <td className="px-6 py-3 text-[#a1a1aa]">{lead.email}</td>
                          <td className="px-6 py-3 capitalize">{lead.vertical}</td>
                          <td className="px-6 py-3 text-[#a1a1aa]">
                            {lead.partnerSlug
                              ? partnerNameMap.get(lead.partnerSlug) || lead.partnerSlug
                              : '—'}
                          </td>
                          <td className="px-6 py-3">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${scoreBadge(lead.qualityScore)}`}
                            >
                              {lead.qualityScore}
                            </span>
                          </td>
                          <td className="px-6 py-3 text-[#f59e0b]">
                            €{lead.commissionEarned.toLocaleString()}
                          </td>
                          <td className="px-6 py-3">
                            <StatusDropdown
                              leadId={lead.id}
                              currentStatus={lead.status}
                              onUpdate={handleStatusUpdate}
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
