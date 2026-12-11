/**
 * Website pricing, managed in the Control Center (Plans & website pricing).
 *
 * The site reads GET {VITE_API_BASE_URL}/public/plans/ - public, read-only,
 * no cookies. If it can't be reached the built-in FALLBACK below is
 * shown, so the page is never empty. Keep FALLBACK roughly
 * in step with the backend's `manage.py seed_plans`.
 */
import { useEffect, useState } from 'react'

export type CompareValue = boolean | string

export type PublicPlan = {
  code: string
  name: string
  tagline: string
  currency: string
  /** Prices to pay, after any discount. */
  monthly_price: number | null
  yearly_price: number | null
  /** List prices before the discount (null when there is no discount). */
  original_monthly_price?: number | null
  original_yearly_price?: number | null
  discount_percent?: number
  discount_label?: string
  discount_ends?: string | null
  custom_pricing: boolean
  max_users: number | null
  users_label: string
  storage_limit_mb: number
  storage_label: string
  featured: boolean
  cta_label: string
  highlights: string[]
}

export type CompareGroup = { title: string; rows: { label: string; values: CompareValue[] }[] }

export type Pricing = { plans: PublicPlan[]; comparison: CompareGroup[] }

const raw = import.meta.env.VITE_API_BASE_URL as string | undefined
export const API_BASE_URL = raw && raw.trim() ? raw.trim().replace(/\/$/, '') : '/api'

const plan = (code: string, name: string, monthly: number | null, users: number | null, gb: number, featured: boolean, tagline: string, cta: string, highlights: string[]): PublicPlan => ({
  code,
  name,
  tagline,
  currency: 'USD',
  monthly_price: monthly,
  yearly_price: monthly === null ? null : monthly * 10,
  custom_pricing: monthly === null,
  max_users: users,
  users_label: users ? `Up to ${users} staff users` : 'Unlimited staff users',
  storage_limit_mb: gb * 1024,
  storage_label: monthly === null ? 'Storage to suit you' : `${gb} GB document storage`,
  featured,
  cta_label: cta,
  highlights,
})

export const FALLBACK: Pricing = {
  plans: [
    plan('basic', 'Basic', 49, 5, 2, false, 'For a small consultancy moving off spreadsheets.', 'Start with Basic', ['Visual pipeline & lead statuses', 'Student profiles & timeline', 'Tasks & follow-ups', 'Excel / CSV import & leads inbox', 'Email from the CRM (SMTP)']),
    plan('standard', 'Standard', 119, 15, 5, true, 'For growing teams running paid lead campaigns.', 'Choose Standard', ['Everything in Basic', 'Facebook & Instagram Lead Ads, many Pages', 'Microsoft 365 / Gmail connect + reply sync', 'Email templates & automations', 'Applications, finance & visa tracking', 'Counselor caseload limits']),
    plan('pro', 'Pro', 249, 50, 20, false, 'For established agencies with larger teams.', 'Choose Pro', ['Everything in Standard', 'Analytics dashboards & audit log', 'Per-counselor permission overrides', 'Priority support & data migration']),
    plan('custom', 'Custom', null, null, 50, false, 'For multi-branch groups and special requirements.', 'Talk to sales', ['Everything in Pro', 'Your own custom domain', 'Private server option', 'Custom integrations & workflows', 'Dedicated account manager', 'Staff training on site or online']),
  ],
  comparison: [
    { title: 'Team & workspace', rows: [{ label: 'Own company subdomain', values: [true, true, true, true] }, { label: 'Custom domain', values: [false, false, false, true] }] },
    {
      title: 'Leads & students',
      rows: [
        { label: 'Pipeline, lead statuses & archive', values: [true, true, true, true] },
        { label: 'Student profile, timeline & documents', values: [true, true, true, true] },
        { label: 'Excel / CSV import & quick-add', values: [true, true, true, true] },
        { label: 'Facebook & Instagram Lead Ads (multiple Pages)', values: [false, true, true, true] },
        { label: 'Manager leads inbox & assignment', values: [true, true, true, true] },
        { label: 'Counselor caseload limits', values: [false, true, true, true] },
        { label: 'Applications with offer, finance & visa / CAS tracking', values: [false, true, true, true] },
      ],
    },
    {
      title: 'Communication',
      rows: [
        { label: 'Email from the CRM via SMTP', values: [true, true, true, true] },
        { label: 'Connect Microsoft 365 / Google Workspace', values: [false, true, true, true] },
        { label: 'Student reply sync to timeline', values: [false, true, true, true] },
        { label: 'Templates, bulk email & automations', values: [false, true, true, true] },
      ],
    },
    {
      title: 'Insights & control',
      rows: [
        { label: 'Analytics dashboards & activity feed', values: [false, false, true, true] },
        { label: 'Per-counselor permission overrides & audit log', values: [false, false, true, true] },
      ],
    },
    {
      title: 'Security & support',
      rows: [
        { label: 'Separate database per company', values: [true, true, true, true] },
        { label: '2FA, lockout policy & idle sign-out', values: [true, true, true, true] },
        { label: 'Scheduled backups', values: [true, true, true, true] },
        { label: 'Onboarding & training', values: ['Online', 'Online', 'Online + data migration', 'Dedicated'] },
        { label: 'Support', values: ['Email', 'Email', 'Priority', 'Account manager'] },
      ],
    },
  ],
}

let cached: Promise<Pricing> | null = null

function loadPricing(): Promise<Pricing> {
  if (!cached) {
    cached = fetch(`${API_BASE_URL}/public/plans/`, { credentials: 'omit', headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: Pricing) => (Array.isArray(data?.plans) && data.plans.length > 0 ? data : FALLBACK))
      .catch((err) => {
        console.warn('[pricing] using built-in plans:', err)
        cached = null // try again next time a component mounts
        return FALLBACK
      })
  }
  return cached
}

/** Plans + comparison table from the backend; null while loading. */
export function usePricing(): Pricing | null {
  const [state, setState] = useState<Pricing | null>(null)
  useEffect(() => {
    let alive = true
    loadPricing().then((p) => alive && setState(p))
    return () => { alive = false }
  }, [])
  return state
}

/** A plan's button pre-selects it in the demo form (#contact). */
export const CHOOSE_PLAN_EVENT = 'heavenxcrm:choose-plan'
export function choosePlan(name: string) {
  window.dispatchEvent(new CustomEvent(CHOOSE_PLAN_EVENT, { detail: name }))
}

export function currencySymbol(code: string): string {
  return ({ USD: '$', EUR: '€', GBP: '£', BDT: '৳', INR: '₹', AUD: 'A$', CAD: 'CA$' } as Record<string, string>)[code] ?? `${code} `
}

export function formatAmount(v: number): string {
  return v.toLocaleString('en-US', { maximumFractionDigits: v % 1 ? 2 : 0 })
}
