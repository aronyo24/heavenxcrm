import { CheckCircle2, Mail, Phone, MessageCircle, StickyNote } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '../components/Section'

function TimelineMock() {
  const items = [
    { icon: Mail, color: 'bg-sky-100 text-sky-600', title: 'Email sent: Offer letter checklist', meta: 'Outbound · Sarah K. · 10:24' },
    { icon: Mail, color: 'bg-emerald-100 text-emerald-600', title: 'Reply received from student', meta: 'Inbound · synced from inbox · 11:02' },
    { icon: Phone, color: 'bg-violet-100 text-violet-600', title: 'Call logged — 12 min, connected', meta: 'Outbound · Sarah K. · 14:15' },
    { icon: MessageCircle, color: 'bg-green-100 text-green-600', title: 'WhatsApp: passport copy received', meta: 'Inbound · 16:40' },
    { icon: StickyNote, color: 'bg-amber-100 text-amber-600', title: 'Note: prefers January intake', meta: 'Internal · visible to team' },
  ]
  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-violet-500 font-bold text-white">NJ</div>
        <div>
          <p className="font-bold text-ink">Nusrat Jahan</p>
          <p className="text-xs text-slate-500">MBA · Australia · Stage: Counseling</p>
        </div>
        <span className="ml-auto rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600">High priority</span>
      </div>
      <ol className="mt-5 space-y-4">
        {items.map(({ icon: Icon, color, title, meta }) => (
          <li key={title} className="flex gap-3">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${color}`}>
              <Icon size={15} />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{title}</p>
              <p className="text-xs text-slate-400">{meta}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Row({ eyebrow, title, body, points, mock, flip }: { eyebrow: string; title: string; body: string; points: string[]; mock: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <p className="text-sm font-bold uppercase tracking-wider text-brand-600">{eyebrow}</p>
        <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-[2.1rem] sm:leading-tight">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{body}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-slate-700">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-500" />
              {p}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-100 to-violet-100 opacity-70" />
          <div className="relative">{mock}</div>
        </div>
      </Reveal>
    </div>
  )
}

export default function Showcase() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl space-y-28 px-5 lg:px-8">
        <Row
          eyebrow="360° student profile"
          title="The whole story of every student, on one screen"
          body="Open a student and see everything: personal and academic details, lead-form answers, applications, tasks and every conversation — in date order."
          points={[
            'Emails you send and replies they send, automatically matched',
            'Calls, WhatsApp, SMS and in-person visits logged in one click',
            'Hand over a student to a colleague with zero context lost',
          ]}
          mock={<TimelineMock />}
        />
      </div>
    </section>
  )
}
