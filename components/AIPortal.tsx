'use client'

import { useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { MessageCircle, X, Send, User, Bot } from 'lucide-react'

const leadFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  budgetRange: z.string().optional(),
  location: z.string().optional(),
  message: z.string().optional(),
})

type LeadFormValues = z.infer<typeof leadFormSchema>

interface ChatMessage {
  role: 'user' | 'bot'
  content: string
}

const WELCOME_MESSAGE: ChatMessage = {
  role: 'bot',
  content:
    'Welcome to Pinnacle Estates. I can help you explore luxury real estate, yachts, aviation, and lifestyle services. What are you looking for today?',
}

const BOT_RESPONSES: Record<string, string> = {
  'real-estate':
    'We work with premier brokerages including Sotheby\'s, Christie\'s, and Knight Frank. Our portfolio spans properties from €1M to €100M+ across major global markets.',
  yacht:
    'Our yacht division partners with Lürssen and other world-class builders. From explorer yachts to megayachts, we can connect you with the right vessel.',
  aviation:
    'Through our NetJets partnership, we offer fractional ownership and charter solutions. What type of aviation service interests you?',
  default:
    'I appreciate your interest. To provide the most tailored service, I recommend connecting with one of our specialist advisors who can discuss your requirements in detail.',
}

function detectVertical(messages: ChatMessage[]): string {
  const text = messages.map((m) => m.content).join(' ').toLowerCase()
  if (text.match(/property|house|apartment|villa|estate|penthouse|real.?estate/))
    return 'real-estate'
  if (text.match(/yacht|boat|sailing|marine|vessel/)) return 'yacht'
  if (text.match(/jet|flight|aviation|aircraft|fly/)) return 'aviation'
  if (text.match(/car|automobile|ferrari|rolls|bentley/)) return 'automobile'
  if (text.match(/bank|wealth|invest|portfolio/)) return 'banking'
  return 'general'
}

function getBotResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase()
  if (lower.match(/property|house|apartment|villa|estate|penthouse|real.?estate/))
    return BOT_RESPONSES['real-estate']
  if (lower.match(/yacht|boat|sailing/)) return BOT_RESPONSES['yacht']
  if (lower.match(/jet|flight|aviation/)) return BOT_RESPONSES['aviation']
  return BOT_RESPONSES['default']
}

function parseCookie(): { referralId: string; partnerSlug: string } | null {
  try {
    const match = document.cookie.match(/pinnacle_ref=([^;]+)/)
    if (!match) return null
    return JSON.parse(decodeURIComponent(match[1]))
  } catch {
    return null
  }
}

export default function AIPortal() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const userMessageCount = messages.filter((m) => m.role === 'user').length
  const showConnectCTA = userMessageCount >= 2 && !showLeadForm && !submitted

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      message: '',
    },
  })

  const sendMessage = useCallback(() => {
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      const botReply: ChatMessage = { role: 'bot', content: getBotResponse(trimmed) }
      setMessages((prev) => [...prev, botReply])
    }, 600)
  }, [input])

  const onSubmitLead = async (values: LeadFormValues) => {
    setSubmitting(true)
    const vertical = detectVertical(messages)
    const cookie = parseCookie()

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          vertical,
          partnerSlug: cookie?.partnerSlug ?? null,
          referralId: cookie?.referralId ?? null,
        }),
      })

      if (res.ok) {
        toast.success(
          'Your enquiry has been submitted. A specialist will contact you within 24 hours.'
        )
        setSubmitted(true)
        setShowLeadForm(false)
      } else {
        const data = await res.json()
        toast.error(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      toast.error('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#f59e0b] text-[#0a0a0f] shadow-lg transition-transform hover:scale-110"
        aria-label="Open AI concierge"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-2xl border border-[#f5f5f5]/10 bg-[#0a0a0f] shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#f5f5f5]/10 px-5 py-4">
        <div>
          <h3 className="text-sm font-bold text-[#f59e0b]">Pinnacle AI Concierge</h3>
          <p className="text-xs text-[#a1a1aa]">Luxury lifestyle assistant</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="text-[#a1a1aa] transition-colors hover:text-[#f5f5f5]"
          aria-label="Close chat"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'bot' && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f59e0b]/20">
                <Bot className="h-4 w-4 text-[#f59e0b]" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#f59e0b] text-[#0a0a0f]'
                  : 'bg-[#1a1a2e] text-[#f5f5f5]'
              }`}
            >
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f5f5]/10">
                <User className="h-4 w-4 text-[#f5f5f5]" />
              </div>
            )}
          </div>
        ))}

        {showConnectCTA && (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowLeadForm(true)}
              className="rounded-full bg-[#f59e0b] px-6 py-2.5 text-sm font-bold text-[#0a0a0f] transition-transform hover:scale-105"
            >
              Speak to a Real Advisor &rarr;
            </button>
          </div>
        )}

        {submitted && (
          <div className="rounded-xl bg-[#1a1a2e] p-5 text-center">
            <div className="mb-2 text-2xl">&#10003;</div>
            <p className="text-sm font-semibold text-[#f59e0b]">Enquiry Received</p>
            <p className="mt-1 text-xs text-[#a1a1aa]">
              A specialist will contact you within 24 hours.
            </p>
          </div>
        )}
      </div>

      {/* Lead form or input */}
      {showLeadForm ? (
        <form
          onSubmit={handleSubmit(onSubmitLead)}
          className="space-y-3 border-t border-[#f5f5f5]/10 p-4"
        >
          <p className="text-xs font-semibold text-[#f59e0b]">Connect with a Human Expert</p>

          <input
            {...register('name')}
            placeholder="Full Name *"
            className="w-full rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />
          {errors.name && <p className="text-xs text-[#dc2626]">{errors.name.message}</p>}

          <input
            {...register('email')}
            placeholder="Email *"
            type="email"
            className="w-full rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />
          {errors.email && <p className="text-xs text-[#dc2626]">{errors.email.message}</p>}

          <input
            {...register('phone')}
            placeholder="Phone (optional)"
            type="tel"
            className="w-full rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />

          <select
            {...register('budgetRange')}
            className="w-full rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] outline-none focus:border-[#f59e0b]"
          >
            <option value="">Select budget range</option>
            <option value="Under €1M">Under €1M</option>
            <option value="€1M–€5M">€1M–€5M</option>
            <option value="€5M–€10M">€5M–€10M</option>
            <option value="€10M–€25M">€10M–€25M</option>
            <option value="€25M+">€25M+</option>
          </select>

          <input
            {...register('location')}
            placeholder="Location of interest"
            className="w-full rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />

          <textarea
            {...register('message')}
            placeholder="Tell us what you're looking for..."
            rows={2}
            className="w-full resize-none rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowLeadForm(false)}
              className="flex-1 rounded-lg border border-[#f5f5f5]/10 py-2 text-sm text-[#a1a1aa] transition-colors hover:text-[#f5f5f5]"
            >
              Back to Chat
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-[#f59e0b] py-2 text-sm font-bold text-[#0a0a0f] transition-opacity disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </div>
        </form>
      ) : !submitted ? (
        <div className="flex gap-2 border-t border-[#f5f5f5]/10 p-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
            placeholder="Ask about properties, yachts, jets..."
            className="flex-1 rounded-lg border border-[#f5f5f5]/10 bg-[#0a0a0f] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#52525b] outline-none focus:border-[#f59e0b]"
          />
          <button
            onClick={sendMessage}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f59e0b] text-[#0a0a0f] transition-transform hover:scale-105"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
