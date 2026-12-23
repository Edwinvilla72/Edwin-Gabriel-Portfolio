import React, { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects, type ProjectEntry } from '../components/projectsData'
import { accent } from './Dock'
import './library.css'

export const colors: Record<string,string> = {
  'intelligent-browser-agents': 'blue', shade: 'green', oltrefoundry: 'purple',
  savvy: 'savvy', knw: 'knw', oasim: 'blue', fitgame: 'yellow', 'icloud-file-downloader': 'blue',
  'finance-tracker': 'green', 'first-portfolio-website': 'red', 'updated-personal-portfolio': 'blue'
}

export function Cover({ project }: { project: ProjectEntry }) {
  return <div className={'eg-cover art-' + project.slug} aria-hidden>
    <img src={project.cover} alt="" draggable={false} width="512" height="512"/>
  </div>
}

export function ProfileAvatar() {
  return <Link className="eg-avatar" to="/#about" aria-label="About Edwin Gabriel">
    <img src="/assets/favicon.png" alt="" width="96" height="96" />
  </Link>
}

let lastSelection = 0
let shelfOffset = 0
let openedFrom: string | undefined

export function Library() {
  const { search, key } = useLocation()
  const navigation = useNavigationType()
  const [selected, setSelected] = useState(() => {
    if (navigation === 'POP' && key === openedFrom) return lastSelection
    const requested = new URLSearchParams(search).get('selected')
    const index = projects.findIndex(p => p.slug === requested)
    return index < 0 ? lastSelection : index
  })
  const row = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number, left: number }>()
  const moved = useRef(false)
  const project = projects[selected]
  const pointer = useRef<{ x: number, y: number }>()
  const switching = useRef(false)

  function reveal(i: number, smooth = true) {
    const list = row.current!
    const item = list.children[i] as HTMLElement
    const left = item.offsetLeft - list.scrollLeft
    const right = left + item.offsetWidth - list.clientWidth
    const shift = left < 14 ? left - 14 : right > -14 ? right + 14 : 0
    if (!shift) return
    const animate = smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches
    switching.current = animate
    list.scrollBy({ left: shift, behavior: animate ? 'smooth' : 'instant' })
  }

  useLayoutEffect(() => {
    lastSelection = selected
    const resize = () => reveal(selected, false)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [selected])

  useLayoutEffect(() => {
    const list = row.current!
    // Restore after the parent has repinned the track and the browser has
    // finished restoring the history entry, including nested scroll offsets.
    const saved = shelfOffset
    let restore = requestAnimationFrame(() => {
      restore = requestAnimationFrame(() => {
        list.scrollLeft = saved
        reveal(selected, false)
      })
    })
    list.addEventListener('scrollend', settle)
    return () => {
      cancelAnimationFrame(restore)
      list.removeEventListener('scrollend', settle)
    }
  }, [])

  function settle() {
    const list = row.current!
    // A swipe can finish with the selected cover entirely outside the shelf.
    switching.current = false
    if (drag.current) return
    const covers = Array.from(list.children) as HTMLElement[]
    const selectedCover = covers.find(item => item.dataset.selected === 'true')!
    const x = selectedCover.offsetLeft - list.scrollLeft
    if (x >= 6 && x + selectedCover.offsetWidth < list.clientWidth - 6) return
    const nearest = covers.reduce((a, b) =>
      Math.abs(b.offsetLeft - list.scrollLeft - 15) < Math.abs(a.offsetLeft - list.scrollLeft - 15) ? b : a)
    setSelected(covers.indexOf(nearest))
    reveal(covers.indexOf(nearest))
  }

  function select(i: number, focus = false) {
    if (i < 0 || i >= projects.length) return
    setSelected(i)
    if (focus) (row.current!.children[i] as HTMLElement).focus({ preventScroll: true })
    reveal(i)
  }

  return <div className="eg-library">
    <div className="eg-library-head">
      <div><ProfileAvatar/><span className="eg-player">Edwin Gabriel</span></div>
    </div>
    <div className="eg-shelf" role="group" aria-label="Projects" ref={row}
      onScroll={e => { shelfOffset = e.currentTarget.scrollLeft }}
      onPointerDown={e => {
        switching.current = false
        moved.current = false
        if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft }
      }}
      onPointerMove={e => {
        if (!drag.current || !e.buttons) return
        const dx = e.clientX - drag.current.x
        if (Math.abs(dx) > 6) {
          moved.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          e.currentTarget.scrollLeft = drag.current.left - dx
        }
      }}
      onPointerUp={() => {
        drag.current = undefined
        if (moved.current) settle()
      }}
      onPointerCancel={() => { drag.current = undefined }}
      onPointerLeave={() => { drag.current = undefined }}
      onClickCapture={e => { if (moved.current && e.detail) e.preventDefault() }}>
      {projects.map((p, i) =>
        <Link key={p.slug} to={'/projects/' + p.slug} aria-label={p.name} draggable={false}
          data-selected={i === selected} tabIndex={i === selected ? 0 : -1}
          onPointerMove={e => {
            if (e.pointerType !== 'mouse' || e.buttons || drag.current) return
            const last = pointer.current
            if (last && Math.hypot(last.x - e.clientX, last.y - e.clientY) < 4) return
            pointer.current = { x: e.clientX, y: e.clientY }
            if (i !== selected && !switching.current) select(i)
          }}
          onFocus={e => { if (e.currentTarget.matches(":focus-visible")) select(i) }}
          onClick={e => { if (!e.defaultPrevented) { openedFrom = key; lastSelection = i } }}
          onKeyDown={e => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault()
              select(i + (e.key === 'ArrowRight' ? 1 : -1), true)
            }
          }}>
          {i === selected && <strong>{p.name}</strong>}
          <Cover project={p}/>
        </Link>)}
    </div>
    <div className="eg-summary" data-project={project.slug} style={['savvy','knw','oasim'].includes(project.slug) ? accent(colors[project.slug]) : undefined} aria-live="polite">
      <div key={project.slug}><span className="eg-meta">{project.slug === 'savvy' || project.slug === 'oasim' ? 'Lead Software Engineer' : project.category} / {project.timeline}</span><p>{project.description}</p></div>
      <Link className="eg-link" onClick={() => { openedFrom = key }} to={'/projects/' + project.slug}>View project <ArrowUpRight size={18}/></Link>
    </div>
  </div>
}
