import Portrait from './Portrait.jsx'

export default function About({ t }) {
  return (
    <section id="about" className="flex flex-col gap-14 bg-navy px-4 pt-16 pb-16 text-white sm:px-[5vw] sm:pt-24 sm:pb-24">
      <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:gap-[6vw]">
        <Portrait alt={t.photo} className="w-72 max-w-full shrink-0 md:w-[34%] md:max-w-md" />
        <div className="flex min-w-0 flex-col gap-6">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] leading-none">{t.about}</h2>
          <p className="max-w-[30ch] text-2xl leading-snug font-medium sm:text-3xl">{t.bio}</p>
          <p className="max-w-[52ch] text-lg">{t.bio2}</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 md:flex-row md:gap-[6vw]">
        <h3 className="shrink-0 text-2xl md:w-[34%] md:max-w-md">{t.how}</h3>
        <ol className="flex min-w-0 flex-1 flex-col divide-y divide-white/25">
          {t.steps.map(([head, body]) => (
            <li key={head} className="flex flex-col gap-1 py-4 first:md:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="shrink-0 text-lg font-medium sm:w-36">{head}</span>
              <span className="text-lg leading-snug">{body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
