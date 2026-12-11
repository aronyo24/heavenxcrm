import { useState } from 'react'
import { Check, Minus, ArrowRight } from 'lucide-react'
import { Button, Reveal, SectionHeading } from '../components/Section'
import { choosePlan, currencySymbol, formatAmount, usePricing, type CompareGroup, type CompareValue, type PublicPlan } from '../lib/pricing'

// Packages, prices and the comparison table are managed in the Control
// Center (Plans & website pricing) and loaded from the backend - see
// src/lib/pricing.ts. Nothing to edit here for a price change.

function perMonth(p: PublicPlan, annual: boolean, original = false): number | null {
  const monthly = original ? p.original_monthly_price : p.monthly_price
  const yearly = original ? p.original_yearly_price : p.yearly_price
  if (p.custom_pricing || monthly === null || monthly === undefined) return null
  if (annual && yearly !== null && yearly !== undefined) return Math.round((yearly / 12) * 100) / 100
  return monthly
}

function endsText(iso: string | null | undefined): string | null {
  if (!iso) return null
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** Biggest yearly saving across plans, in whole months (for the toggle badge). */
function yearlyBadge(plans: PublicPlan[]): string | null {
  let best = 0
  for (const p of plans) {
    // Compare list prices so a discount (applied to both) doesn't skew it.
    const monthly = p.original_monthly_price ?? p.monthly_price
    const yearly = p.original_yearly_price ?? p.yearly_price
    if (p.custom_pricing || !monthly || yearly === null || yearly === undefined) continue
    best = Math.max(best, (monthly * 12 - yearly) / monthly)
  }
  if (best < 0.5) return null
  const months = Math.round(best)
  return months >= 1 && Math.abs(best - months) < 0.05 ? `${months} month${months > 1 ? 's' : ''} free` : `Save up to ${Math.round((best / 12) * 100)}%`
}

function CellMark({ v }: { v: CompareValue }) {
  if (v === true) return <Check size={18} strokeWidth={3} className="mx-auto text-brand-600" aria-label="Included" />
  if (v === false || v === '') return <Minus size={18} className="mx-auto text-slate-300" aria-label="Not included" />
  return <span className="text-sm font-semibold text-ink">{v}</span>
}

function SkeletonCards() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4" aria-busy="true" aria-label="Loading plans">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-[520px] animate-pulse rounded-3xl border border-slate-200 bg-slate-50" />
      ))}
    </div>
  )
}

export default function Plans() {
  const pricing = usePricing()
  const [annual, setAnnual] = useState(true)
  const plans = pricing?.plans ?? []
  const badge = yearlyBadge(plans)
  const hasYearly = plans.some((p) => !p.custom_pricing && p.yearly_price !== null)
  const yearly = annual && hasYearly
  const featuredIndex = plans.findIndex((p) => p.featured)
  const cols = plans.length >= 4 ? 'xl:grid-cols-4' : plans.length === 3 ? 'lg:grid-cols-3' : ''
  const currencies = [...new Set(plans.filter((p) => !p.custom_pricing).map((p) => p.currency))]

  // Users and storage always come straight from each package's limits.
  const limits: CompareGroup = {
    title: 'Limits',
    rows: [
      { label: 'Staff users', values: plans.map((p) => (p.max_users ? String(p.max_users) : 'Unlimited')) },
      { label: 'Document storage', values: plans.map((p) => (p.custom_pricing ? 'Custom' : p.storage_label.replace(' document storage', ''))) },
    ],
  }
  const groups = pricing ? [limits, ...pricing.comparison] : []

  return (
    <section id="plans" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing per company, not per seat"
          lead="One price covers your whole team up to the plan limit. Every plan includes setup, your own private workspace and support from the Technoheaven team."
        />

        {hasYearly && (
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center rounded-full bg-slate-100 p-1 ring-1 ring-slate-200" role="group" aria-label="Billing period">
              {([
                [false, 'Monthly'],
                [true, 'Yearly'],
              ] as const).map(([val, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setAnnual(val)}
                  aria-pressed={annual === val}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${annual === val ? 'bg-white text-ink shadow-sm' : 'text-slate-500 hover:text-ink'}`}
                >
                  {label}
                  {val && badge && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">{badge}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {!pricing ? (
          <SkeletonCards />
        ) : (
          <div className={`mt-12 grid gap-6 md:grid-cols-2 ${cols}`}>
            {plans.map((p, i) => {
              const amount = perMonth(p, yearly)
              const was = p.discount_percent ? perMonth(p, yearly, true) : null
              const sym = currencySymbol(p.currency)
              const dark = p.featured
              const ends = endsText(p.discount_ends)
              return (
                <Reveal key={p.code} delay={i * 0.06}>
                  <div
                    className={`relative flex h-full flex-col rounded-3xl p-7 ${
                      dark ? 'bg-ink text-white shadow-2xl shadow-brand-900/30 ring-2 ring-brand-500' : 'border border-slate-200 bg-white'
                    }`}
                  >
                    {dark && (
                      <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-brand-500 to-[#6d3fc0] px-3 py-1 text-xs font-bold text-white">Most popular</span>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`text-lg font-bold ${dark ? 'text-white' : 'text-ink'}`}>{p.name}</h3>
                      {!!p.discount_percent && (
                        <span className="shrink-0 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm shadow-rose-500/30">
                          {p.discount_percent}% OFF
                        </span>
                      )}
                    </div>
                    <p className={`mt-1.5 min-h-[40px] text-sm ${dark ? 'text-slate-300' : 'text-slate-500'}`}>{p.tagline}</p>
                    {!!p.discount_percent && (p.discount_label || ends) && (
                      <p className={`mt-3 text-xs font-semibold ${dark ? 'text-rose-300' : 'text-rose-600'}`}>
                        {p.discount_label}
                        {p.discount_label && ends ? ' · ' : ''}
                        {ends ? `Ends ${ends}` : ''}
                      </p>
                    )}
                    <div className="mt-6 flex items-end gap-1">
                      {was !== null && amount !== null && (
                        <span className={`mr-1 pb-1 text-lg font-semibold line-through ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                          {sym}
                          {formatAmount(was)}
                        </span>
                      )}
                      {amount === null ? (
                        <span className={`text-4xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>Custom</span>
                      ) : (
                        <>
                          <span className={`text-4xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
                            {sym}
                            {formatAmount(amount)}
                          </span>
                          <span className={`pb-1 text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>/ month</span>
                        </>
                      )}
                    </div>
                    <p className={`mt-1 h-5 text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {amount === null
                        ? 'Tailored quote for your organisation'
                        : yearly && p.yearly_price !== null
                          ? `Billed yearly: ${sym}${formatAmount(p.yearly_price)}`
                          : 'Billed monthly'}
                      {amount !== null && was !== null && <span className="sr-only"> (was {sym}{formatAmount(was)})</span>}
                    </p>
                    <div className={`mt-6 space-y-1 rounded-2xl p-3.5 text-sm font-semibold ${dark ? 'bg-white/5 text-white' : 'bg-slate-50 text-ink'}`}>
                      <p>{p.users_label}</p>
                      <p className={dark ? 'text-slate-300' : 'text-slate-600'}>{p.storage_label}</p>
                    </div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {p.highlights.map((f) => (
                        <li key={f} className={`flex items-start gap-2.5 text-sm ${dark ? 'text-slate-200' : 'text-slate-600'}`}>
                          <Check size={17} className={`mt-0.5 shrink-0 ${dark ? 'text-brand-300' : 'text-brand-500'}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button href="#contact" onClick={() => choosePlan(p.name)} variant={dark ? 'primary' : 'ghost'} className="mt-8 w-full">
                      {p.cta_label} <ArrowRight size={16} />
                    </Button>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
        {pricing && (
          <p className="mt-6 text-center text-xs text-slate-400">
            Prices in {currencies.length === 1 ? currencies[0] : 'the currency shown'}, excluding local taxes. Need more users or storage on any plan? Ask us for an add-on.
          </p>
        )}

        {pricing && plans.length > 0 && groups.some((g) => g.rows.length) && (
          <Reveal className="mt-20">
            <h3 className="text-center text-2xl font-extrabold tracking-tight text-ink">Compare every plan</h3>
            <div className="mt-8 overflow-x-auto rounded-3xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="p-5 text-sm font-semibold text-slate-500">Features</th>
                    {plans.map((p) => (
                      <th key={p.code} className={`w-36 p-5 text-center text-sm font-bold ${p.featured ? 'bg-brand-50 text-brand-700' : 'text-ink'}`}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {groups.map((g) => (
                    <GroupRows key={g.title} group={g} span={plans.length + 1} featuredIndex={featuredIndex} />
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

function GroupRows({ group, span, featuredIndex }: { group: CompareGroup; span: number; featuredIndex: number }) {
  if (!group.rows.length) return null
  return (
    <>
      <tr className="bg-slate-50">
        <td colSpan={span} className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
          {group.title}
        </td>
      </tr>
      {group.rows.map(({ label, values }) => (
        <tr key={label} className="border-b border-slate-100 last:border-0">
          <td className="p-4 pl-5 text-sm font-medium text-slate-700">{label}</td>
          {values.map((c, i) => (
            <td key={i} className={`p-4 text-center ${i === featuredIndex ? 'bg-brand-50/50' : ''}`}>
              <CellMark v={c} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}
