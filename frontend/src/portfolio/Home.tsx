import { Library } from './Library'
import React from 'react'
import { chapters, Dock, accent } from './Dock'
import { useJourney } from './useJourney'
import { Link } from 'react-router-dom'
import { Intro, About, Journey, Personal, Contact } from './Chapters'
import './portfolio.css'
import './chapters.css'
import './motion.css'

export default function Home() {
  const { viewport, track, active } = useJourney()
  const [view, choose] = React.useState(0)
  const content = [<Intro/>, <About choose={choose}/>, <Journey view={view} choose={choose}/>, <Library/>, <Personal/>, <Contact/>]
  const index = Math.max(0, chapters.findIndex(c => c.id === active))
  return <main className="eg">
    <header className="eg-header" hidden={active === 'projects'} style={accent(chapters[index].color)}>
      <Link to="/#home" aria-label="Edwin Gabriel home">eg<em>.</em></Link>
      <span className="eg-meta">{index === 0 ? 'Orlando, Florida' : chapters[index].label}</span>
    </header>
    <div ref={viewport} className="eg-view">
      <div ref={track} className="eg-track">
        {chapters.map((c,i) => <section data-chapter aria-label={c.label} key={c.id} id={c.id} style={accent(c.color)}>{content[i]}</section>)}
      </div>
    </div>
    <div className="eg-count" style={accent(chapters[index].color)} aria-hidden>
      <em>0{index+1}</em> / 06
    </div>
    <Dock items={chapters} active={active} />
  </main>
}
