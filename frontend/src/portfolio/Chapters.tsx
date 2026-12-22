import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, ArrowRight, FileDown } from 'lucide-react'
import { profiles, timelines, childhood, headshot, resume } from './profile'

export function Intro() {
  return <>
    <div className="eg-hero">
      <div><h1>Edwin<br/><em>Gabriel.</em></h1>
        <p>Software engineer &amp; independent builder.</p>
      </div>
      <img className="eg-portrait" src={headshot} alt="Edwin Gabriel Villanueva" />
    </div>
    <Link to="/#about" className="eg-scroll"><ArrowDown size={17}/> Scroll to explore</Link>
  </>
}

export function About({ choose }: { choose: (index: number) => void }) {
  const [index, setIndex] = useState(0)
  const profile = profiles[index]
  return <div className="eg-split">
    <div className="eg-photo">
      {profiles.map(p => <img key={p.label} loading="lazy" src={p.photo} alt={p.alt}
        aria-hidden={p !== profile} className={p === profile ? 'visible' : ''}/>)}
    </div>
    <div>
      <div className="eg-options" role="group" aria-label="About profiles">
        {profiles.map((p, i) => <button key={p.label} aria-pressed={i === index} onClick={() => setIndex(i)}>{p.label}</button>)}
      </div>
      <div className="eg-copy" key={index} aria-live="polite">
        <span className="eg-meta">{profile.meta}</span>
        <h2>{profile.title}</h2>
        <p>{profile.text}</p>
        <Link className="eg-link" to={profile.to} onClick={() => { if (profile.view !== undefined) choose(profile.view) }}>
          {profile.link} <ArrowRight size={18}/>
        </Link>
      </div>
    </div>
  </div>
}

export function Journey({ view, choose }: { view: number, choose: (index: number) => void }) {
  return <div className="eg-history">
    <div>
      <h2>Journey<em>.</em></h2>
      <div role="tablist" aria-label="Journey" className="eg-options">
        {['Experience','Education'].map((label, i) =>
          <button role="tab" key={label} id={'tab-' + i} aria-controls="timeline" aria-selected={view === i}
            tabIndex={view === i ? 0 : -1} onClick={() => choose(i)}
            onKeyDown={e => {
              if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return
              e.preventDefault()
              const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i
              choose(next)
              document.getElementById('tab-' + next)?.focus({ preventScroll: true })
            }}>{label}</button>)}
      </div>
      <a href={resume} className="eg-link" download>Résumé <FileDown size={18}/></a>
    </div>
    <div role="tabpanel" tabIndex={0} id="timeline" aria-labelledby={'tab-' + view}>
      {timelines[view].map(entry => <article key={entry.name}>
        <span className="eg-meta">{entry.dates}</span>
        <h3>{entry.name}</h3><strong>{entry.role}</strong><p>{entry.detail}</p>
      </article>)}
      {view === 0 && <Link className="eg-link" to="/internship-portfolio">Internship portfolio <ArrowUpRight size={18}/></Link>}
    </div>
  </div>
}

export function Personal() {
  return <div className="eg-split">
    <div>
      <h2>Before the<br/><em>first line.</em></h2>
      <p>In 2015 I watched the April Nintendo Direct and ended up on Nintendo’s careers page. I was eleven. I wanted to know if I could work there one day.</p>
      <p>That question got me into C. These days I write in other ways too, especially poetry. And when I’m away from a keyboard, I love to sing.</p>
      <Link className="eg-link" to="/blog/personal">Personal writing <ArrowUpRight size={18}/></Link>
    </div>
    <figure><img src={childhood} loading="lazy" alt="A childhood photo of Edwin"/><figcaption>Little me.</figcaption></figure>
  </div>
}

export function Contact() {
  return <div className="eg-contact">
    <h2>Say <em>hello.</em></h2>
    <a href="mailto:edwin.villa2@icloud.com">edwin.villa2@icloud.com <ArrowUpRight/></a>
    <div>
      <a href="https://github.com/Edwinvilla72">GitHub</a>
      <a href="https://www.linkedin.com/in/edwin-villanueva/">LinkedIn</a>
      <a href={resume} download>Résumé</a>
      <Link to="/blog">Blog</Link>
      <Link to="/contact">Write a message</Link>
    </div>
  </div>
}
