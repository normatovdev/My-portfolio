import { useEffect, useRef } from 'react'

export default function Face({ className = '' }) {
  const svg = useRef(null)
  const eyes = useRef(null)
  useEffect(() => {
    const look = (e) => {
      const r = svg.current.getBoundingClientRect()
      const dx = e.clientX - r.left - r.width / 2
      const dy = e.clientY - r.top - r.height * 0.42
      const k = 11 / Math.max(Math.hypot(dx, dy), 60)
      eyes.current.setAttribute('transform', `translate(${dx * k} ${dy * k})`)
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [])
  return (
    <svg ref={svg} viewBox="0 0 400 440" aria-hidden="true" className={className}>
      <path d="M30 440c0-110 80-140 170-140s170 30 170 140z" fill="#2459f0" />
      <rect x="160" y="250" width="80" height="90" rx="36" fill="#cf3520" />
      <rect x="84" y="70" width="232" height="230" rx="54" fill="#ffc91f" />
      <path d="M72 128C60 20 150 6 208 22c70-22 128 24 120 106-40 4-60-20-76-44-40 38-110 50-180 44z" fill="#1d1740" />
      <circle cx="84" cy="188" r="24" fill="#ffc91f" /><circle cx="316" cy="188" r="24" fill="#ffc91f" />
      <circle cx="152" cy="178" r="32" fill="#fff" /><circle cx="248" cy="178" r="32" fill="#fff" />
      <g ref={eyes}><circle cx="152" cy="178" r="15" fill="#1d1740" /><circle cx="248" cy="178" r="15" fill="#1d1740" /></g>
      <path d="M156 240c18 28 70 28 88 0" fill="none" stroke="#1d1740" strokeWidth="12" strokeLinecap="round" />
    </svg>
  )
}
