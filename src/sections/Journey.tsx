import { Reveal, SectionHeading } from '../components/Section'

const leadStatuses = ['New', 'In progress', 'No response', 'Unreachable', 'Not interested', 'Not potential', 'Future', 'Bad timing']
const applicationStages = [
  'Application submitted',
  'Pending documents',
  'Interview booked',
  'Awaiting test results',
  'Test passed',
  'Conditional offer',
  'Unconditional offer',
  'Enrolled',
]
const visaStages = ['CAS requested', 'CAS issued', 'Visa applied', 'Visa approved']
const financeStages = ['Applied / in progress', 'Approved', 'Self-funded / sponsored']

function Chips({ items, tone }: { items: string[]; tone: string }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((s) => (
        <span key={s} className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>
          {s}
        </span>
      ))}
    </div>
  )
}

export default function Journey() {
  return (
    <section id="journey" className="bg-slate-50/70 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="The student journey"
          title={<>From the first enquiry to the <span className="text-gradient">departure gate</span></>}
          lead="These are the real stages in HeavenxCRM, the same ones your team clicks every day. A change of lead status, pipeline stage or application status can email the student automatically."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Step 1 · Lead</span>
              <h3 className="mt-2 text-xl font-bold text-ink">Qualify every enquiry</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Leads from ads, imports and walk-ins get an owner and a status, so nobody is forgotten and nobody is called twice.
              </p>
              <Chips items={leadStatuses} tone="bg-sky-50 text-sky-700" />
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-2">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Step 2 · Applications</span>
              <h3 className="mt-2 text-xl font-bold text-ink">Track each university application separately</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                A student can apply to several courses at once. Each application keeps its own status, documents and history, plus
                rejected and withdrawn outcomes for honest reporting.
              </p>
              <ol className="mt-5 grid gap-2 sm:grid-cols-4">
                {applicationStages.map((s, i) => (
                  <li key={s} className="flex items-center gap-2 rounded-xl bg-amber-50/70 px-3 py-2 text-xs font-semibold text-amber-800">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-500 text-[10px] text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-2">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl">
              <img
                src="/images/visa-departure.webp"
                alt="Students walking through an international airport terminal with luggage"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
              <div className="relative flex h-full flex-col justify-end p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-300">Step 3 · Finance & visa</span>
                <h3 className="mt-2 text-xl font-bold text-white">Finance and visa progress, side by side</h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-slate-200">
                  International students get their own journey with visa and CAS tracking; local students skip the visa steps automatically.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[...financeStages, ...visaStages].map((s) => (
                    <span key={s} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl">
              <img
                src="/images/graduates.webp"
                alt="Graduates throwing their caps in the air"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/60 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Step 4 · Enrolled</span>
                <h3 className="mt-2 text-xl font-bold text-white">Celebrate, then measure</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                  Enrolments and unconditional offers count as admitted on the dashboard, so you see your real conversion rate.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
