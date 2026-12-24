import { NAME } from '../content.js'

export default function Header({ t, lang, setLang }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-3 sm:px-[5vw]">
      <a href="#top" className="flex min-h-11 items-center gap-2 font-display text-lg font-semibold">
        <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-md bg-tomato text-xl leading-none font-extrabold text-white">{NAME[0]}</span>
        {NAME}
      </a>
      <nav aria-label={t.navLabel} className="order-last flex w-full gap-6 sm:order-none sm:w-auto sm:gap-8">
        {Object.entries(t.nav).map(([id, label]) => (
          <a key={id} href={`#${id}`} className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline">{label}</a>
        ))}
      </nav>
      <div role="group" aria-label={t.lang} className="flex gap-1">
        {[['ru', 'Рус'], ['en', 'Eng']].map(([code, label]) => (
          <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}
            className="h-11 min-w-14 rounded-xl px-3 font-medium transition-colors hover:bg-night/10 aria-pressed:bg-night aria-pressed:text-white">
            {label}
          </button>
        ))}
      </div>
    </header>
  )
}
