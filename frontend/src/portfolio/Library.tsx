import React, { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CloudDownload, MousePointer2 } from 'lucide-react'
import { projects, type ProjectEntry } from '../components/projectsData'
import { accent } from './Dock'
import './library.css'

export const colors: Record<string,string> = {
  'intelligent-browser-agents': 'blue', shade: 'green', oltrefoundry: 'purple',
  knw: 'orange', fitgame: 'yellow', 'icloud-file-downloader': 'blue',
  'finance-tracker': 'green', 'first-portfolio-website': 'red', 'updated-personal-portfolio': 'blue'
}

export function Cover({ project }: { project: ProjectEntry }) {
  const art: Record<string,React.ReactNode> = {
    'intelligent-browser-agents': <><b>IBA</b><MousePointer2 fill="var(--ink)" strokeWidth={1.4}/></>,
    shade: <><i/><b>SHADE</b></>,
    oltrefoundry: <><i/><b>Oltre<br/>Foundry</b></>,
    knw: <img alt="" src={project.gallery?.[0].src}/>,
    fitgame: <><b>FIT<br/>GAME</b><i/></>,
    'icloud-file-downloader': <><CloudDownload strokeWidth={1.5}/><b>iCloud<br/>Downloader</b></>,
    'finance-tracker': <><i/><b>FamFin</b></>,
    'first-portfolio-website': <b>&lt;eg /&gt;</b>,
    'updated-personal-portfolio': <b>eg<span>.</span></b>
  }
  return <div className={'eg-cover art-' + project.slug} aria-hidden style={accent(colors[project.slug] ?? 'purple')}>
    {art[project.slug] ?? <b>{project.name}</b>}
  </div>
}

let lastSelection = 0

export function Library() {
  const { search } = useLocation()
  const [selected, setSelected] = useState(() => {
    const requested = new URLSearchParams(search).get('selected')
    const index = projects.findIndex(p => p.slug === requested)
    return index < 0 ? lastSelection : index
  })
  const row = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number, left: number }>()
  const moved = useRef(false)
  const project = projects[selected]

  function reveal(i: number, smooth = true) {
    const list = row.current!
    const item = list.children[i] as HTMLElement
    const left = item.offsetLeft - list.scrollLeft
    const right = left + item.offsetWidth - list.clientWidth
    const shift = left < 14 ? left - 14 : right > -14 ? right + 14 : 0
    if (shift) list.scrollBy({ left: shift, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' })
  }

  useLayoutEffect(() => {
    lastSelection = selected
    const resize = () => reveal(selected, false)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [selected])

  useLayoutEffect(() => {
    reveal(selected, false)
    const list = row.current!
    // A swipe can finish with the selected cover entirely outside the shelf.
    function settle() {
      const covers = Array.from(list.children) as HTMLElement[]
      const selectedCover = covers.find(item => item.dataset.selected === 'true')!
      const x = selectedCover.offsetLeft - list.scrollLeft
      if (x >= 6 && x + selectedCover.offsetWidth < list.clientWidth - 6) return
      const nearest = covers.reduce((a, b) =>
        Math.abs(b.offsetLeft - list.scrollLeft - 15) < Math.abs(a.offsetLeft - list.scrollLeft - 15) ? b : a)
      setSelected(covers.indexOf(nearest))
      reveal(covers.indexOf(nearest))
    }
    list.addEventListener('scrollend', settle)
    return () => list.removeEventListener('scrollend', settle)
  }, [])

  function select(i: number, focus = false) {
    if (i < 0 || i >= projects.length) return
    setSelected(i)
    if (focus) (row.current!.children[i] as HTMLElement).focus({ preventScroll: true })
    reveal(i)
  }

  return <div className="eg-library">
    <div className="eg-library-head">
      <h2>Projects<em>.</em></h2>
      <div>
        <button disabled={!selected} aria-label="Previous project" onClick={() => select(selected - 1)}><ArrowLeft/></button>
        <span className="eg-meta">{selected + 1} / {projects.length}</span>
        <button disabled={selected === projects.length - 1} aria-label="Next project" onClick={() => select(selected + 1)}><ArrowRight/></button>
      </div>
    </div>
    <div className="eg-shelf" ref={row}
      onPointerDown={e => {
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
      onPointerUp={() => { drag.current = undefined }}
      onPointerCancel={() => { drag.current = undefined }}
      onPointerLeave={() => { drag.current = undefined }}
      onClickCapture={e => { if (moved.current && e.detail) e.preventDefault() }}>
      {projects.map((p, i) =>
        <Link key={p.slug} to={'/projects/' + p.slug} aria-label={p.name} draggable={false}
          data-selected={i === selected} tabIndex={i === selected ? 0 : -1}
          onPointerMove={e => {
            if (e.pointerType === 'mouse' && !e.buttons && i !== selected && !drag.current) select(i)
          }}
          onFocus={e => { if (e.currentTarget.matches(":focus-visible")) select(i) }}
          onClick={() => { lastSelection = i }}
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
    <div className="eg-summary" aria-live="polite">
      <div><span className="eg-meta">{project.category} / {project.timeline}</span><p>{project.description}</p></div>
      <Link className="eg-link" to={'/projects/' + project.slug}>View project <ArrowUpRight size={18}/></Link>
    </div>
  </div>
}
