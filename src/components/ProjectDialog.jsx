import { useEffect, useRef } from 'react'
import Shot from './Shot.jsx'

export default function ProjectDialog({ t, lang, project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  const p = project?.[lang]
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-labelledby="project-title"
      className="m-auto max-h-[90dvh] w-[min(720px,calc(100%-32px))] overflow-y-auto rounded-2xl bg-white p-0 text-night backdrop:bg-night/80">
      {p && (
        <div className="flex flex-col">
          <Shot project={project} className="h-44 w-full shrink-0 sm:h-64" />
          <div className="flex flex-col gap-6 p-5 sm:p-8">
            <div className="flex flex-col gap-2">
              <h2 id="project-title" className="text-2xl leading-tight sm:text-4xl">{p.title}</h2>
              <p>{project.stack.join(', ')}</p>
            </div>
            {[[t.task, p.task], [t.done, p.work], [t.detail, p.detail]].map(([head, body]) => (
              <div key={head} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                <h3 className="shrink-0 text-base sm:w-40">{head}</h3>
                <p>{body}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-3">
              {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center rounded-xl bg-tomato px-5 font-medium text-white">{t.visit}</a>}
              {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center rounded-xl bg-night px-5 font-medium text-white transition-colors hover:bg-sky">{t.code}</a>}
              <button type="button" onClick={onClose} className="min-h-12 rounded-xl px-5 font-medium transition-colors hover:bg-night/10">{t.close}</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
