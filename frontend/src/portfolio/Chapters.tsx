import { InterestTabs } from './InterestTabs'
import { categories, favorites, sampleGames } from './favorites'
import Music from './Music'
import Stack from './Stack'
import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, ArrowRight, FileDown } from 'lucide-react'
import { profiles, timelines, album, headshot, resume } from './profile'

export function Intro() {
  return <>
    <div className="eg-hero">
      <div className="eg-name">
        <h1><span className="eg-mask"><span>Edwin</span></span>{' '}
          <span className="eg-mask"><em>Gabriel.</em></span>
        </h1>
        <p>Full Stack Software Engineer</p>
      </div>
      <div className="eg-portrait">
        <img src={headshot} alt="Edwin Gabriel Villanueva" />
      </div>
    </div>
  </>
}

export function About({ choose }: { choose: (index: number) => void }) {
  const [index, setIndex] = useState(0)
  const profile = profiles[index]
  return <div className="eg-split">
    <div className="eg-photo">
      <span aria-hidden="true">About</span>
      {profiles.map(p => <img key={p.label} loading="lazy" src={p.photo} alt={p.alt}
        aria-hidden={p !== profile} className={p === profile ? 'visible' : ''} />)}
    </div>
    <div>
      <div className="eg-options" role="group" aria-label="About profiles">
        {profiles.map((p, i) => <button key={p.label} aria-pressed={i === index} onClick={() => setIndex(i)}>{p.label}</button>)}
      </div>
      <div className="eg-copy" aria-live="polite" aria-atomic="true"><div key={index}>
        <span className="eg-meta">{profile.meta}</span>
        <h2>{profile.title}</h2>
        <p>{profile.text}</p>
        <Link className="eg-link" to={profile.to} onClick={() => { if (profile.view !== undefined) choose(profile.view) }}>
          {profile.link} <ArrowRight size={18} />
        </Link>
      </div></div>
    </div>
  </div>
}

export function Journey({ view, choose }: { view: number, choose: (index: number) => void }) {
  return <div className="eg-history">
    <div>
      <h2 className="eg-mask"><span>Experience.</span></h2>
      <div role="tablist" aria-label="Journey" className="eg-options">
        {['Professional', 'Education'].map((label, i) =>
          <button role="tab" key={label} id={'tab-' + i} aria-controls="timeline" aria-selected={view === i}
            tabIndex={view === i ? 0 : -1} onClick={() => choose(i)}
            onKeyDown={e => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
              e.preventDefault()
              const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i
              choose(next)
              document.getElementById('tab-' + next)?.focus({ preventScroll: true })
            }}>{label}</button>)}
      </div>
      <a href={resume} className="eg-link" download>Résumé <FileDown size={18} /></a>
    </div>
    <div role="tabpanel" tabIndex={0} id="timeline" aria-labelledby={'tab-' + view}>
      {timelines[view].map(entry => <article key={entry.name}>
        <span className="eg-meta">{entry.dates}</span>
        <h3>{entry.name}</h3><strong>{entry.role}</strong><p>{entry.detail}</p>
      </article>)}
      {view === 0 && <Link className="eg-link" to="/internship-portfolio">Internship portfolio <ArrowUpRight size={18} /></Link>}
    </div>
  </div>
}

const interests = ['Photos', 'Music', 'Favorites', 'Writing']

export function Personal() {
  const [slide, setSlide] = useState(0)
  const [tab, setTab] = useState(0)
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [pick, setPick] = useState(0)
  const category = categories[categoryIndex]
  const custom = favorites[category]
  const items = category === 'Games' && !custom.length ? sampleGames : custom
  const selected = items[pick]
  const showFavorites = interests[tab] === 'Favorites'
  const selectPhoto = useRef<(index: number) => void>(null)
  const photo = album[slide]
  const move = (step: number) => selectPhoto.current?.((slide + step + album.length) % album.length)

  return <div className="eg-split">
    <div>
      <h2>Let's get<br /><em>personal.</em></h2>
      <InterestTabs id="interest" label="Personal interests" tabs={interests} selected={tab} onSelect={setTab} />
      <div className="interest-panels">
        {[
          <React.Fragment key="photos">
            <p>From my workbench to graduation day, with a few appearances by Raven.</p>
            <div className="photo-strip" role="group" aria-label="Choose a photo">
              {album.map((item, i) => <button key={item.src} aria-label={'Show photo ' + (i + 1) + ', ' + item.caption}
                aria-pressed={slide === i} onClick={() => selectPhoto.current?.(i)}>
                <img src={item.src} alt="" loading="lazy" draggable={false} />
              </button>)}
            </div>
          </React.Fragment>,
          <Music key="music" active={tab === 1} />,
          <div key="favorites" className="favorite-picker">
            <InterestTabs id="favorite" label="Favorite categories" tabs={categories} selected={categoryIndex}
              onSelect={index => { setCategoryIndex(index); setPick(0) }} />
            {categories.map((name, i) => <div role="tabpanel" key={name} id={'favorite-panel-' + i}
              aria-labelledby={'favorite-' + i} hidden={i !== categoryIndex}>
              {i === categoryIndex && <>
                <div className="favorite-list" data-category={category}>
                  {items.map((item, index) => <button key={item.title} aria-pressed={index === pick} onClick={() => setPick(index)}>
                    <img src={item.image} alt="" width="36" height="36" loading="lazy" />
                    <span>{item.title}{item.artist && <small>{item.artist}</small>}</span>
                    {item.runnerUp && <small className="runner-up">Runner-up</small>}
                    <ArrowRight aria-hidden size={17} />
                  </button>)}
                </div>
                {category === 'Games' && <div className="favorite-footer">
                  <Link className="eg-link" to="/blog/personal/nintendo-goal-origin">
                    My Nintendo story <ArrowUpRight size={16} />
                  </Link>
                  {!custom.length && <small>Sample picks</small>}
                </div>}
              </>}
            </div>)}
          </div>,
          <React.Fragment key="writing">
            <h3>Poetry &amp; personal essays</h3>
            <p>I write poems and keep a blog about school, work and what I’m learning along the way.</p>
            <Link className="eg-link" to="/blog/personal">Personal writing <ArrowUpRight size={18} /></Link>
          </React.Fragment>
        ].map((content, i) => <div role="tabpanel" key={interests[i]} id={'interest-panel-' + i}
          aria-labelledby={'interest-' + i} aria-hidden={i !== tab} tabIndex={i === tab ? 0 : -1}>
          {content}
        </div>)}
      </div>
    </div>
    {showFavorites && <figure className="favorite-art" aria-label={category + ' preview'}>
      <img key={selected.image} src={selected.image} alt={selected.title} />
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <strong>{selected.title}</strong>
          {selected.description && <span className="favorite-description">{selected.description}</span>}
        </span>
        <button aria-label="Previous favorite" onClick={() => setPick((pick + items.length - 1) % items.length)}>←</button>
        <small>{pick + 1} / {items.length}</small>
        <button aria-label="Next favorite" onClick={() => setPick((pick + 1) % items.length)}>→</button>
      </figcaption>
    </figure>}
    <figure hidden={showFavorites} aria-label="Personal photo album">
      <div className="album-stage">
        <Stack controls={selectPhoto} visible={3} spread={.86} depth={.25} radius={0} frame={8}
          threshold={54} tilt={10} sendToBackOnClick onChange={setSlide}
          cards={album.map(item => <img key={item.src} style={{ objectPosition: item.position }} src={item.src}
            alt={item.alt} loading="lazy" draggable={false} />)} />
      </div>
      <figcaption>
        <span aria-live="polite">{photo.caption}</span>
        <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
        <small>{slide + 1} / {album.length}</small>
        <button aria-label="Next photo" onClick={() => move(1)}>→</button>
      </figcaption>
    </figure>
  </div>
}

export function Contact() {
  return <div className="eg-contact">
    <h2><span className="eg-mask"><span>Say <em>hello.</em></span></span></h2>
    <a href="mailto:edwin.villa2@icloud.com">edwin.villa2@icloud.com <ArrowUpRight /></a>
    <div>
      <a href="https://github.com/Edwinvilla72">GitHub</a>
      <a href="https://www.linkedin.com/in/edwin-villanueva/">LinkedIn</a>
      <a href={resume} download>Résumé</a>
      <Link to="/blog">Blog</Link>
      <Link to="/contact">Write a message</Link>
    </div>
  </div>
}
