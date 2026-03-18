'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import type { Lead } from '@/lib/affiliate'
import { PARTNERS } from '@/lib/affiliate'

const VERTICAL_COLORS: Record<string, string> = {
  'real-estate': '#f59e0b',
  yacht: '#3b82f6',
  aviation: '#8b5cf6',
  automobile: '#ef4444',
  banking: '#22c55e',
  general: '#6b7280',
}

interface LeadsChartProps {
  leads: Lead[]
}

export function PartnerBarChart({ leads }: LeadsChartProps) {
  const data = PARTNERS.map((p) => {
    const partnerLeads = leads.filter((l) => l.partnerSlug === p.slug)
    return {
      name: p.name.length > 15 ? p.name.slice(0, 15) + '...' : p.name,
      leads: partnerLeads.length,
      commission: partnerLeads.reduce((sum, l) => sum + l.commissionEarned, 0),
    }
  }).filter((d) => d.leads > 0)

  if (data.length === 0) {
    return <p className="py-8 text-center text-sm text-[#52525b]">No partner data yet</p>
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
        <XAxis dataKey="name" tick={{ fill: '#a1a1aa', fontSize: 11 }} angle={-20} textAnchor="end" height={60} />
        <YAxis tick={{ fill: '#a1a1aa', fontSize: 12 }} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid #f5f5f5/10', borderRadius: 8 }}
          labelStyle={{ color: '#f5f5f5' }}
          itemStyle={{ color: '#f59e0b' }}
        />
        <Bar dataKey="leads" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Leads" />
        <Bar dataKey="commission" fill="#22c55e" radius={[4, 4, 0, 0]} name="Commission (€)" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function VerticalPieChart({ leads }: LeadsChartProps) {
  const verticalMap = new Map<string, number>()
  for (const lead of leads) {
    verticalMap.set(lead.vertical, (verticalMap.get(lead.vertical) || 0) + 1)
  }

  const data = Array.from(verticalMap.entries()).map(([name, value]) => ({ name, value }))

  if (data.length === 0) {
    return <p className="py-8 text-center text-sm text-[#52525b]">No vertical data yet</p>
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={VERTICAL_COLORS[entry.name] || '#6b7280'} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ backgroundColor: '#1a1a2e', border: 'none', borderRadius: 8 }}
          itemStyle={{ color: '#f5f5f5' }}
        />
        <Legend wrapperStyle={{ color: '#a1a1aa', fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

interface StatusDropdownProps {
  leadId: string
  currentStatus: string
  onUpdate: (id: string, status: string) => void
}

export function StatusDropdown({ leadId, currentStatus, onUpdate }: StatusDropdownProps) {
  const statuses = ['new', 'qualified', 'contacted', 'converted', 'rejected']
  return (
    <select
      value={currentStatus}
      onChange={(e) => onUpdate(leadId, e.target.value)}
      className="rounded-md border border-[#f5f5f5]/10 bg-[#0a0a0f] px-2 py-1 text-xs text-[#f5f5f5] outline-none focus:border-[#f59e0b]"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  )
}
