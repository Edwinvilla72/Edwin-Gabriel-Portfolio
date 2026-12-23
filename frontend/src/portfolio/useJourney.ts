import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { chapterEase, createInertia, motion } from './motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const wide = '(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)'
const remembered = new Map<string, string>()

export function useJourney(horizontal = true) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('')
  const go = useRef<(id: string, smooth: boolean) => void>(() => {})
  const location = useLocation()
  const action = useNavigationType()
  const entry = location.key + location.pathname + location.hash

  useLayoutEffect(() => {
    const frame = viewport.current!
    const row = track.current!
    const panels = Array.from(row.children) as HTMLElement[]
    const media = matchMedia(wide)
    let tween: gsap.core.Tween | undefined
    let inertia: ReturnType<typeof createInertia> | undefined
    let current = ''
    let raf = 0
    const travel = () => row.scrollWidth - frame.clientWidth
    function measure() {
      const width = frame.clientWidth
      const height = innerHeight
      let best = -1
      let next = ''
      // Batch geometry reads before writing reveal state.
      const rects = panels.map(panel => panel.getBoundingClientRect())
      panels.forEach((panel, i) => {
        const r = rects[i]
        const area = Math.max(0, Math.min(width, r.right) - Math.max(0, r.left)) *
          Math.max(0, Math.min(height, r.bottom) - Math.max(0, r.top))
        if (area > best) { best = area; next = panel.id }
        if (!tween || area <= 0) return
        const visible = area / (width * height)
        if (visible >= motion.headingAt) panel.classList.add('has-heading')
        if (visible >= motion.visualAt) panel.classList.add('has-visual')
        if (visible >= motion.copyAt) panel.classList.add('has-copy')
        panel.style.setProperty('--drift', (r.left / width * motion.parallax).toFixed(3) + 'vw')
      })
      if (next !== current) { current = next; setActive(next) }

    }
    function scroll() {
      if (!tween && !raf) raf = requestAnimationFrame(() => { raf = 0; measure() })
    }
    go.current = (id, smooth) => {
      const target = panels.find(p => p.id === id) ?? panels[0]
      const pin = tween?.scrollTrigger
      const top = pin ? pin.start + target.offsetLeft / travel() * (pin.end - pin.start)
        : scrollY + target.getBoundingClientRect().top
      if (inertia) inertia.navigate(top, smooth)
      else window.scrollTo({ top, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' })
      if (!smooth) { ScrollTrigger.update(); measure() }
    }
    function reset() {
      inertia?.destroy()
      inertia = undefined
      tween?.scrollTrigger?.kill()
      tween?.revert()
      tween = undefined
      frame.classList.remove('eg-wide')
    }
    function setup() {
      const previous = current
      if ((!horizontal || !media.matches) && !tween && previous) { measure(); return }
      reset()
      if (horizontal && media.matches) {
        frame.classList.add('eg-wide')
        if (panels.some(p => p.scrollHeight > frame.clientHeight + 1)) reset()
        else try {
          tween = gsap.to(row, {
            x: () => -travel(), ease: chapterEase(panels.length - 1),
            scrollTrigger: { trigger: frame, start: 'top top', end: () => '+=' + travel(),
              pin: true, scrub: true, invalidateOnRefresh: true, onUpdate: measure }
          })
          tween.scrollTrigger?.refresh()
          inertia = createInertia()
        } catch (error) {
          reset()
          console.warn('Using vertical layout', error)
        }
      }
      if (previous) go.current(previous, false)
      measure()
    }
    function focus(e: FocusEvent) {
      const panel = (e.target as HTMLElement).closest<HTMLElement>('[data-chapter]')
      if (!tween || !panel || !(e.target as HTMLElement).matches(':focus-visible')) return
      panel.classList.add('has-heading', 'has-visual', 'has-copy')
      if (Math.abs(panel.getBoundingClientRect().left) > 1) go.current(panel.id, false)
    }
    setup()
    row.addEventListener('focusin', focus)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', setup)
    media.addEventListener('change', setup)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', setup)
      row.removeEventListener('focusin', focus)
      media.removeEventListener('change', setup)
      cancelAnimationFrame(raf)
      reset()
    }
  }, [horizontal, location.pathname])

  useLayoutEffect(() => {
    const id = (action === 'POP' && remembered.get(entry)) || location.hash.slice(1)
    go.current(id, action !== 'POP' && !!id && !!active)
  }, [entry])
  useLayoutEffect(() => {
    if (active) remembered.set(entry, active)
    if (remembered.size > 100) remembered.delete([...remembered.keys()][0])
  }, [active, entry])
  return { active, viewport, track, go }
}
