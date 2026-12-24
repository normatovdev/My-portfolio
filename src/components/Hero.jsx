import { useMemo, useRef, useState } from 'react'
import { NAME, projects, skills } from '../content.js'
import usePlayground from '../usePlayground.js'

const COLORS = ['bg-tomato text-white', 'bg-night text-white', 'bg-white text-night', 'bg-sky text-white', 'bg-rose text-night']
const PILLS = [COLORS[1], COLORS[3], COLORS[4], COLORS[0]]

export default function Hero({ t, lang, onOpen }) {
  const pit = useRef(null)
  const [loose, setLoose] = useState(false)
  const pieces = useMemo(() => [
    ...[...NAME].map((label, i) => ({ key: `l${i}`, kind: 'letter', label, round: i % 4 === 1, color: COLORS[i % 5] })),
    ...skills[lang].map((label, i) => ({ key: `s${i}`, kind: 'skill', label, color: PILLS[i % 4] })),
    ...projects.map((p) => ({ key: p.id, kind: 'project', id: p.id, label: p[lang].title, color: 'bg-white text-night' })),
  ], [lang])
  const { live, toggle } = usePlayground(pit, pieces, { onOpen, onLoose: setLoose })

  return (
    <section className="relative flex h-[calc(100svh-116px)] max-h-[860px] min-h-[600px] sm:h-[calc(100svh-68px)] sm:min-h-[640px] flex-col overflow-hidden">
      <div className="pointer-events-none relative z-10 flex flex-wrap items-start justify-between gap-5 px-4 pt-4 sm:px-[5vw] sm:pt-6">
        <div className="flex flex-col gap-3">
          <h1 className="max-w-[17ch] text-[clamp(1.6rem,4vw,3.1rem)] leading-[1.08]">{t.hero}</h1>
          <p className="max-w-[44ch] text-lg leading-snug">{t.hint}</p>
        </div>
        {live && (
          <button type="button" onClick={toggle} className="pointer-events-auto min-h-12 rounded-xl bg-night px-5 font-medium text-white transition-colors hover:bg-sky">
            {loose ? t.collect : t.drop}
          </button>
        )}
      </div>
      <div ref={pit} aria-hidden="true"
        className={`absolute inset-0 ${live ? '' : 'flex flex-wrap content-end items-end gap-2 p-4'}`}>
        {pieces.map((p) => (
          <div key={p.key} data-key={p.key}
            className={`flex cursor-grab touch-none items-center justify-center whitespace-nowrap font-display font-bold select-none active:cursor-grabbing ${p.color} ${live ? 'absolute top-0 left-0 will-change-transform' : ''} ${
              p.kind === 'letter'
                ? `size-(--s) text-[calc(var(--s)*.62)] leading-none font-extrabold ${p.round ? 'rounded-full' : 'rounded-[calc(var(--s)*.16)]'}`
                : p.kind === 'skill'
                  ? 'h-9 rounded-full px-3 text-xs sm:h-13 sm:px-6 sm:text-base'
                  : 'h-11 rounded-xl border-3 border-night px-3 text-xs sm:h-18 sm:px-6 sm:text-lg'
            }`}>
            {p.label}
          </div>
        ))}
      </div>
    </section>
  )
}
