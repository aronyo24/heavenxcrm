import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '../components/Section'

// Product facts only, counted from the live CRM, never customer numbers we can't prove.
const facts = [
  ['8', 'lead statuses'],
  ['11', 'application stages'],
  ['6', 'visa / CAS stages'],
  ['11', 'role permissions'],
]

export default function Story() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-brand-100 to-violet-100" />
            <img
              src="/images/counselling-session.webp"
              alt="A counselor talking with a student about university options"
              loading="lazy"
              width={1400}
              height={933}
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-slate-900/15"
            />
            <div className="absolute -bottom-8 left-6 right-6 grid grid-cols-4 gap-2 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-900/5 backdrop-blur sm:left-10 sm:right-10">
              {facts.map(([n, l]) => (
                <div key={l} className="text-center">
                  <p className="text-2xl font-extrabold text-ink sm:text-3xl">{n}</p>
                  <p className="mt-0.5 text-[11px] font-medium leading-tight text-slate-500 sm:text-xs">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="pt-6 lg:pt-0">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Built for education consultancies</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Your counselors change lives. Let the CRM handle the paperwork.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Generic sales CRMs think in deals and invoices. HeavenxCRM thinks in students, courses, intakes, offers and visas, because it was
            designed together with a working study-abroad agency and has run its day-to-day admissions since launch.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              'Every lead from Facebook, Instagram, imports and walk-ins in one place',
              'Counselors see only their own caseload; managers see everything',
              'Offers, finance and visa progress visible at a glance',
              'Your own company workspace on a private, separate database',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-500" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
