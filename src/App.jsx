import { useEffect, useState } from 'react'
import { projects, text } from './content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

function savedLang() {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ru' } catch { return 'ru' }
}

export default function App() {
  const [lang, setLang] = useState(savedLang)
  const [openId, setOpenId] = useState(null)
  const t = text[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang, t])

  return (
    <div id="top" className="flex flex-col">
      <Header t={t} lang={lang} setLang={setLang} />
      <main className="flex flex-col">
        <Hero t={t} lang={lang} onOpen={setOpenId} />
        <Projects t={t} lang={lang} onOpen={setOpenId} />
        <About t={t} />
      </main>
      <Contact t={t} />
      <ProjectDialog t={t} lang={lang} project={projects.find((p) => p.id === openId)} onClose={() => setOpenId(null)} />
    </div>
  )
}
