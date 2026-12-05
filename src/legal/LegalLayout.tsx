import type { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const CONTACT_EMAIL = 'info@technoheaven.org'

export type LegalSection = { id: string; title: string; body: ReactNode }

/** Shared shell for /privacy-policy/ and /terms/: title, dates, contents list, numbered sections. */
export default function LegalLayout({
  title,
  intro,
  updated,
  sections,
}: {
  title: string
  intro: ReactNode
  updated: string
  sections: LegalSection[]
}) {
  return (
    <>
      <Navbar />
      <main className="bg-slate-50 pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <header className="border-b border-slate-200 pb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">HeavenxCRM · Legal</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
            <p className="mt-4 text-sm text-slate-500">Last updated: {updated}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">{intro}</div>
          </header>

          <nav aria-label="Contents" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Contents</h2>
            <ol className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-brand-700 hover:underline">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal mt-10 space-y-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-2xl font-bold tracking-tight text-ink">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-slate-700">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
