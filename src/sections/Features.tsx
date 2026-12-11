import {
  KanbanSquare,
  FileCheck2,
  MessagesSquare,
  ListTodo,
  Sparkles,
  BarChart3,
  MailCheck,
  FolderOpen,
  FileSpreadsheet,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { Facebook } from '../components/BrandIcons'
import { Reveal, SectionHeading } from '../components/Section'

type Feature = { icon: ComponentType<{ size?: number; className?: string }>; title: string; body: string; points: string[]; tint: string }

const features: Feature[] = [
  {
    icon: Facebook,
    title: 'Facebook & Instagram lead capture',
    body: 'Connect as many Facebook Pages as you run ads from with one "Continue with Facebook" click. New Lead Ads arrive in real time with the original form answers.',
    points: ['Multiple Pages per company, each on/off', 'Pick which lead forms to import', 'Real-time webhook plus a safety sync'],
    tint: 'from-[#1877f2] to-sky-500',
  },
  {
    icon: KanbanSquare,
    title: 'Visual admission pipeline',
    body: 'Drag students across stages from New to Enrolled, and give every lead a clear status, priority and next follow-up date.',
    points: ['Drag-and-drop Kanban board', '8 lead statuses: New to Future intake', 'Archive and restore old leads'],
    tint: 'from-sky-500 to-brand-600',
  },
  {
    icon: FileSpreadsheet,
    title: 'Bulk lead import',
    body: 'Bring your existing student list across from Excel or CSV in minutes. Imported leads land in the inbox ready to be assigned.',
    points: ['.xlsx and .csv files', 'Unassigned leads go to the manager inbox', 'Quick-add for walk-ins and phone calls'],
    tint: 'from-emerald-500 to-green-600',
  },
  {
    icon: FileCheck2,
    title: 'Applications, offers, finance & visa',
    body: 'One student, many courses. Track every application from submission through interviews and offers to enrolment, plus student finance and visa / CAS.',
    points: ['11 application stages incl. conditional & unconditional', 'Finance and visa / CAS status per application', 'Visual student journey for local & international students'],
    tint: 'from-amber-500 to-orange-500',
  },
  {
    icon: MailCheck,
    title: 'Email that works with your mailbox',
    body: 'Connect Microsoft 365 or Google Workspace with one sign-in, or use any SMTP server. Emails go out from your own address and replies come back to the student.',
    points: ['Microsoft 365, Gmail or SMTP', 'Student replies synced to the timeline', 'Branded templates and bulk email'],
    tint: 'from-indigo-500 to-blue-600',
  },
  {
    icon: Sparkles,
    title: 'Email automations',
    body: 'Keep students informed without lifting a finger. Automatic emails go out when an application, pipeline stage or lead status changes.',
    points: ['Rules you switch on and off per event', 'Your own editable templates', 'Runs in the background'],
    tint: 'from-purple-500 to-violet-700',
  },
  {
    icon: MessagesSquare,
    title: 'Every conversation in one timeline',
    body: 'Emails, calls, WhatsApp, SMS, in-person visits, messages and internal notes all live on the student’s timeline, in date order.',
    points: ['Log a call or WhatsApp in one click', 'Quick chat straight from the student list', 'Hand over a student with zero context lost'],
    tint: 'from-emerald-500 to-teal-500',
  },
  {
    icon: FolderOpen,
    title: 'Student documents',
    body: 'Upload, view and download passports, transcripts, offer letters and certificates, kept with the student they belong to.',
    points: ['Drag-and-drop upload', 'PDF, JPG, PNG, DOC and DOCX', 'Private to your team'],
    tint: 'from-rose-500 to-pink-500',
  },
  {
    icon: ListTodo,
    title: 'Tasks, reminders & follow-ups',
    body: 'Tasks, appointments and follow-ups linked to each student and counselor, with overdue and due-today counts always in view.',
    points: ['Due dates and priorities', 'Pending / in-progress / done board', 'Overdue badge in the navigation'],
    tint: 'from-cyan-500 to-sky-600',
  },
  {
    icon: BarChart3,
    title: 'Dashboards, roles & audit',
    body: 'Live KPIs for leads, stages, applications and team activity. Admins, managers and counselors each see exactly what they should.',
    points: ['11 granular CRM permissions', 'Counselor caseloads & limits', 'Full activity and audit log'],
    tint: 'from-slate-600 to-slate-800',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative bg-slate-50/70 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Platform"
          title={<>Everything your admissions team needs. <span className="text-gradient">Nothing it doesn’t.</span></>}
          lead="Every feature below is live in HeavenxCRM today. No roadmap promises, no “coming soon”."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06}>
              <article className="group relative h-full rounded-3xl border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl hover:shadow-slate-900/10">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.tint} text-white shadow-lg`}>
                  <f.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.body}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-500">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
