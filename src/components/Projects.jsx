import { projects } from '../content.js'
import Shot from './Shot.jsx'

export default function Projects({ t, lang, onOpen }) {
  return (
    <section id="work" className="flex flex-col gap-8 bg-gray-100 px-4 py-16 text-night sm:px-[5vw] sm:py-24">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] leading-none">{t.work}</h2>
      <div className="flex flex-wrap gap-x-6 gap-y-12">
        {projects.map((p, i) => (
          <button key={p.id} type="button" onClick={() => onOpen(p.id)}
            className={`group flex min-w-0 basis-full flex-col gap-4 rounded-2xl text-left ${i === 0 ? '' : i === 1 ? 'md:grow-[1.5] md:basis-[40%]' : 'md:grow md:basis-[30%]'}`}>
            <Shot project={p} className={`w-full rounded-2xl transition-opacity group-hover:opacity-85 ${i === 0 ? 'h-64 sm:h-[34rem]' : 'h-72 sm:h-96'}`} />
            <span className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <span className="flex flex-col gap-1">
                <span className="font-display text-xl font-semibold sm:text-2xl">{p[lang].title}</span>
                <span>{p[lang].short}</span>
              </span>
              <span className="text-night/75 underline decoration-night/40 underline-offset-4 transition-colors group-hover:text-night group-hover:decoration-night">{t.open}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
