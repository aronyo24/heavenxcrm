import { Database, KeyRound, LockKeyhole, Timer, BellRing, ScrollText, HardDriveDownload, Globe2 } from 'lucide-react'
import { Reveal, SectionHeading } from '../components/Section'

const items = [
  { icon: Database, title: 'A separate database per company', body: 'Your student data never shares a database with another agency. Sessions from one company are rejected by every other.' },
  { icon: Globe2, title: 'Your own workspace address', body: 'Every company gets its own subdomain, with its own logo and its own staff accounts.' },
  { icon: KeyRound, title: 'Two-factor authentication', body: 'Staff scan a QR code with any authenticator app. On request we can make 2FA required for every account in your company.' },
  { icon: LockKeyhole, title: 'Lockout & password policy', body: 'Accounts lock after repeated wrong passwords. Lock time, attempt limit and minimum password length are set per company.' },
  { icon: Timer, title: 'Automatic idle sign-out', body: 'Unattended screens sign out after a warning, across every open tab, so a shared office PC stays safe.' },
  { icon: BellRing, title: 'Security alerts', body: 'Unusual spikes in failed logins are detected and reported to our platform team.' },
  { icon: ScrollText, title: 'Audit trail', body: 'Who changed what and when is recorded for CRM activity, so managers can always trace an action.' },
  { icon: HardDriveDownload, title: 'Backups & encrypted secrets', body: 'Scheduled database and file backups with checksums. Integration tokens and mail passwords are stored encrypted.' },
]

export default function Security() {
  return (
    <section id="security" className="relative overflow-hidden bg-ink py-24 lg:py-32">
      <div className="bg-grid-dark absolute inset-0" />
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Security & privacy"
          title="Built to keep student data private"
          lead="Passports, transcripts and family finances pass through your agency every day. HeavenxCRM keeps it separated, protected and under your control."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 0.06}>
              <div className="h-full rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.07]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-[#6d3fc0] text-white shadow-lg shadow-brand-500/20">
                  <it.icon size={20} />
                </span>
                <h3 className="mt-5 font-bold text-white">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
