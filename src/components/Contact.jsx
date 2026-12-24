import { NAME, contacts } from '../content.js'
import DevHero from './DevHero.jsx'

export default function Contact({ t }) {
  const ready = contacts.filter((c) => c.href)
  const waiting = contacts.filter((c) => !c.href).map((c) => c.label).join(', ')

  return (
    <footer id="contact" className="flex flex-col gap-12 bg-sky px-4 pt-16 pb-6 text-white sm:px-[5vw] sm:pt-24">
      <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-12 md:self-center">
          <div className="flex flex-col gap-5">
            <h2 className="max-w-[16ch] text-[clamp(2rem,6.4vw,5rem)] leading-[1.05]">{t.contact}</h2>
            <p className="max-w-[44ch] text-xl">{t.contactText}</p>
          </div>
          {ready.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {ready.map((c) => (
                <li key={c.label} className="flex">
                  <a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="flex min-h-12 flex-wrap items-center gap-x-3 rounded-xl bg-white px-5 py-2 text-night transition-colors hover:bg-sun">
                    <span className="font-medium">{c.label}</span><span>{c.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {waiting && <p className="text-lg">{t.soon} {waiting}</p>}
        </div>
        <DevHero className="h-96 w-auto shrink-0 self-center md:h-[30rem] md:self-end" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span>{NAME}, {t.role}</span>
        <a href="#top" className="flex min-h-11 items-center font-medium underline underline-offset-4">{t.top}</a>
      </div>
    </footer>
  )
}
