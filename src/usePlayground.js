import { useCallback, useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'

const { Bodies, Body, Composite, Constraint, Engine } = Matter
const STEP = 1000 / 60
const TILT = 0.28
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function usePlayground(ref, pieces, { onOpen, onLoose }) {
  const [live] = useState(() => !calm())
  const game = useRef(null)
  const calls = useRef({ onOpen, onLoose })
  useEffect(() => { calls.current = { onOpen, onLoose } })

  useEffect(() => {
    const pit = ref.current
    let stop = () => {}
    let timer
    let width = 0

    const setLetterSize = () => {
      const n = pieces.filter((p) => p.kind === 'letter').length
      const W = pit.clientWidth
      const perRow = W < 560 && n > 6 ? Math.ceil(n / 2) : n
      pit.style.setProperty('--s', `${Math.min(pit.clientHeight * 0.24, (W - 32) / (perRow * 1.08))}px`)
      return perRow
    }

    const start = () => {
      stop()
      const perRow = setLetterSize()
      if (!live) {
        const click = (e) => {
          const p = pieces.find((x) => x.key === e.target.dataset.key)
          if (p?.kind === 'project') calls.current.onOpen(p.id)
        }
        pit.addEventListener('click', click)
        stop = () => pit.removeEventListener('click', click)
        return
      }

      const W = pit.clientWidth
      const H = pit.clientHeight
      const intro = pit.previousElementSibling
      const introEnd = intro.offsetTop + intro.offsetHeight
      const engine = Engine.create()
      const { world } = engine
      const wall = { isStatic: true }
      Composite.add(world, [
        Bodies.rectangle(W / 2, H + 100, W + 800, 200, wall),
        Bodies.rectangle(-100, 0, 200, H * 8, wall),
        Bodies.rectangle(W + 100, 0, 200, H * 8, wall),
      ])

      const items = pieces.map((p, i) => {
        const el = pit.querySelector(`[data-key="${p.key}"]`)
        const w = el.offsetWidth
        const h = el.offsetHeight
        const letter = p.kind === 'letter'
        const opts = { restitution: 0.35, friction: 0.4, chamfer: { radius: letter ? w * 0.16 : p.kind === 'skill' ? h / 2 - 1 : 12 } }
        const item = { ...p, el, w, h, letter, home: null, homing: false }
        if (letter) {
          const rows = Math.ceil(countLetters(pieces) / perRow)
          const row = Math.floor(i / perRow)
          const inRow = Math.min(perRow, countLetters(pieces) - row * perRow)
          const gap = w * 1.08
          const middle = Math.max(H * (rows > 1 ? 0.47 : 0.53), introEnd + 20 + (rows * gap) / 2)
          item.home = { x: W / 2 + ((i % perRow) - (inRow - 1) / 2) * gap, y: middle + (row - (rows - 1) / 2) * gap }
          item.body = p.round
            ? Bodies.circle(item.home.x, item.home.y, w / 2, { restitution: 0.45, friction: 0.3 })
            : Bodies.rectangle(item.home.x, item.home.y, w, h, opts)
          Body.setStatic(item.body, true)
          item.body.collisionFilter.mask = 0
        } else {
          item.body = Bodies.rectangle(w / 2 + Math.random() * Math.max(0, W - w), -60 - (i - countLetters(pieces)) * 50, w, h, opts)
        }
        Composite.add(world, item.body)
        return item
      })
      const letters = items.filter((o) => o.letter)

      const release = (o) => {
        o.homing = false
        o.body.collisionFilter.mask = -1
        Body.setStatic(o.body, false)
        calls.current.onLoose(true)
      }
      const toggle = () => {
        if (letters.some((o) => !o.body.isStatic)) {
          drop()
          for (const o of letters) {
            Body.setStatic(o.body, true)
            Body.setAngle(o.body, Math.atan2(Math.sin(o.body.angle), Math.cos(o.body.angle)))
            o.body.collisionFilter.mask = 0
            o.homing = true
          }
          calls.current.onLoose(false)
        } else {
          for (const o of letters) {
            release(o)
            Body.setVelocity(o.body, { x: (Math.random() - 0.5) * 16, y: -5 - Math.random() * 8 })
            Body.setAngularVelocity(o.body, (Math.random() - 0.5) * 0.2)
          }
        }
      }

      const step = () => {
        for (const o of letters) {
          if (!o.homing) continue
          const { x, y } = o.body.position
          const dx = o.home.x - x
          const dy = o.home.y - y
          const near = Math.abs(dx) + Math.abs(dy) < 0.5 && Math.abs(o.body.angle) < 0.01
          Body.setPosition(o.body, near ? { ...o.home } : { x: x + dx * 0.13, y: y + dy * 0.13 })
          Body.setAngle(o.body, near ? 0 : o.body.angle * 0.85)
          if (near) { o.homing = false; o.body.collisionFilter.mask = -1 }
        }
        Engine.update(engine, STEP)
        for (const o of items) {
          const b = o.body
          if (!o.letter && Math.abs(b.angle) > TILT) {
            Body.setAngle(b, Math.sign(b.angle) * TILT)
            Body.setAngularVelocity(b, b.angularVelocity * -0.2)
          }
          const { x, y } = b.position
          if (y > H + 150 || x < -150 || x > W + 150) {
            Body.setPosition(b, { x: W / 2, y: -80 })
            Body.setVelocity(b, { x: 0, y: 0 })
          }
        }
      }
      const paint = () => {
        for (const o of items) {
          const { x, y } = o.body.position
          o.el.style.transform = `translate(${x - o.w / 2}px, ${y - o.h / 2}px) rotate(${o.body.angle}rad)`
        }
      }

      let raf = 0
      let last = 0
      let debt = 0
      let steps = 0
      const loop = (now) => {
        debt = Math.min(debt + now - (last || now), 80)
        last = now
        while (debt >= STEP) {
          step()
          debt -= STEP
          if (++steps === 170) for (const o of letters) if (o.body.isStatic && !o.homing) o.body.collisionFilter.mask = -1
        }
        paint()
        raf = requestAnimationFrame(loop)
      }
      const view = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf)
        last = 0
        if (e.isIntersecting) raf = requestAnimationFrame(loop)
      })
      for (; steps < 40; steps++) step()
      view.observe(pit)
      paint()

      let grab = null
      const at = (e) => {
        const r = pit.getBoundingClientRect()
        return { x: e.clientX - r.left, y: e.clientY - r.top }
      }
      const drop = () => {
        if (grab) Composite.remove(world, grab.rope)
        grab = null
      }
      const down = (e) => {
        const o = items.find((x) => x.el === e.target)
        if (!o || grab || e.button > 0) return
        pit.setPointerCapture(e.pointerId)
        const p = at(e)
        const c = o.body.position
        const rope = Constraint.create({ pointA: p, bodyB: o.body, pointB: { x: p.x - c.x, y: p.y - c.y }, length: 0, stiffness: 0.14, damping: 0.1 })
        grab = { o, rope, from: p, moved: false }
        if (!o.body.isStatic) Composite.add(world, rope)
      }
      const move = (e) => {
        if (!grab) return
        const p = at(e)
        if (!grab.moved && Math.hypot(p.x - grab.from.x, p.y - grab.from.y) > 6) {
          grab.moved = true
          if (grab.o.body.isStatic) { release(grab.o); Composite.add(world, grab.rope) }
        }
        grab.rope.pointA = p
      }
      const up = (e) => {
        if (!grab) return
        const { o, moved } = grab
        drop()
        if (!moved && o.kind === 'project' && e.type === 'pointerup') calls.current.onOpen(o.id)
      }
      const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up }
      for (const [name, fn] of Object.entries(events)) pit.addEventListener(name, fn)

      calls.current.onLoose(false)
      game.current = { toggle }
      stop = () => {
        cancelAnimationFrame(raf)
        view.disconnect()
        for (const [name, fn] of Object.entries(events)) pit.removeEventListener(name, fn)
        Composite.clear(world, false)
        Engine.clear(engine)
        for (const o of items) o.el.style.transform = ''
      }
    }

    const size = new ResizeObserver(() => {
      if (pit.clientWidth === width) return
      const first = !width
      width = pit.clientWidth
      clearTimeout(timer)
      timer = setTimeout(start, first ? 0 : 200)
    })
    let gone = false
    Promise.race([document.fonts.load('800 40px "Unbounded Variable"', 'NЯ'), new Promise((r) => setTimeout(r, 1500))])
      .catch(() => {})
      .then(() => { if (!gone) size.observe(pit) })

    return () => { gone = true; clearTimeout(timer); size.disconnect(); stop() }
  }, [ref, pieces, live])

  return { live, toggle: useCallback(() => game.current?.toggle(), []) }
}

function countLetters(pieces) {
  return pieces.filter((p) => p.kind === 'letter').length
}
