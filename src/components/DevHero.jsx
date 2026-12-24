import { useEffect, useRef } from 'react'

const NIGHT = '#1d1740', LIGHT = '#342a6b', SUN = '#ffc91f', SHADE = '#e3ab08', TOMATO = '#cf3520', DEEP = '#a92a18'

export default function DevHero({ className = '' }) {
  const svg = useRef(null)
  const eyes = useRef(null)
  useEffect(() => {
    const look = (e) => {
      const r = svg.current.getBoundingClientRect()
      const dx = e.clientX - r.left - r.width / 2
      const dy = e.clientY - r.top - r.height * 0.2
      const k = 8 / Math.max(Math.hypot(dx, dy), 50)
      eyes.current.setAttribute('transform', `translate(${dx * k} ${dy * k})`)
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [])
  return (
    <svg ref={svg} viewBox="0 -4 300 624" aria-hidden="true" className={className}>
      <ellipse cx="150" cy="598" rx="128" ry="14" fill="#1a45c4" />
      <path d="M88 400h124l-5 170h-46l-11-130-11 130H93z" fill={NIGHT} />
      <path d="M94 552h45M161 552h45" stroke={LIGHT} strokeWidth="12" />
      <path d="M70 588c0-18 18-26 32-26h40v26zM230 588c0-18-18-26-32-26h-40v26z" fill={TOMATO} />
      <path d="M68 586h74v12H72c-4 0-6-6-4-12zM232 586h-74v12h70c4 0 6-6 4-12z" fill="#fff" />
      <path d="M88 226c0-40 28-52 62-52s62 12 62 52l-30 26h-64z" fill={DEEP} />
      <path d="M126 176h48v32l-24 20-24-20z" fill={SHADE} />
      <path d="M100 212c18 0 28 26 50 26s32-26 50-26c26 0 36 16 36 42l-8 152c0 10-6 16-16 16H88c-10 0-16-6-16-16l-8-152c0-26 10-42 36-42z" fill={TOMATO} />
      <path d="M73 404h154l-1 6c-1 8-6 12-14 12H88c-8 0-13-4-14-12z" fill={DEEP} />
      <path d="M130 236l-3 42M170 236l3 42" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M78 248L56 330l38 48M222 248l22 82-38 48" fill="none" stroke={DEEP} strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M92 294h116c7 0 12 5 12 12v72H80v-72c0-7 5-12 12-12z" fill="#e9ecf8" />
      <path d="M68 378h164v6c0 6-4 10-10 10H78c-6 0-10-4-10-10z" fill="#b9c0da" />
      <path d="M136 322l-16 15 16 15M164 322l16 15-16 15" fill="none" stroke={NIGHT} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="82" cy="386" r="17" fill={SUN} /><circle cx="218" cy="386" r="17" fill={SUN} />
      <circle cx="78" cy="122" r="15" fill={SUN} /><circle cx="222" cy="122" r="15" fill={SUN} />
      <rect x="78" y="46" width="144" height="146" rx="36" fill={SUN} />
      <path d="M71 86C62 20 118 8 154 18c44-14 82 14 76 68-26 2-38-12-48-28-24 24-68 32-111 28z" fill={NIGHT} />
      <circle cx="120" cy="118" r="20" fill="#fff" /><circle cx="180" cy="118" r="20" fill="#fff" />
      <path d="M72 112C58-14 242-14 228 112" fill="none" stroke="#fff" strokeWidth="11" />
      <rect x="56" y="94" width="28" height="54" rx="13" fill="#fff" /><rect x="216" y="94" width="28" height="54" rx="13" fill="#fff" />
      <g ref={eyes}><circle cx="120" cy="118" r="9.5" fill={NIGHT} /><circle cx="180" cy="118" r="9.5" fill={NIGHT} /></g>
      <path d="M124 156c10 16 42 16 52 0" fill="none" stroke={NIGHT} strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}
