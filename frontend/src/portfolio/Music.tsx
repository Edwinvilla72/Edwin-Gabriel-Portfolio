import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import descriptions from '../../assets/snippets/descriptions.json'
import './music.css'

const files = import.meta.glob<string>('../../assets/snippets/*.{[mM][pP]3,[wW][aA][vV],[mM]4[aA],[oO][gG][gG],[aA][aA][cC]}', {
  eager: true, query: '?url', import: 'default'
})
const samples = import.meta.glob<string>('../../assets/snippet-demos/*.wav', {
  eager: true, query: '?url', import: 'default'
})
const demo = !Object.keys(files).length
const tracks = Object.entries(demo ? samples : files)
  .sort(([a],[b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([path,src]) => ({
    src,
    title: path.split('/').pop()!
      .replace(/\.[^.]+$/, '')
      .replaceAll('_', ' ')
      .replace(/^\d+\s*-\s*/, '')
      .replace(/^Edwin Gabriel\s*[-–—]\s*/i, '')
      .replace(/\s*\(\d+\)$/, '')
      .replace(/(?:\s*\(snippet\)|\s+snip)$/i, '')
      .trim()
  }))

function clock(time: number) {
  return Math.floor(time / 60) + ':' + String(Math.floor(time % 60)).padStart(2,'0')
}

function Track({ title, src, active, onPlay }: {
  title: string, src: string, active: boolean, onPlay: (player: HTMLAudioElement) => void
}) {
  const audio = useRef<HTMLAudioElement>(null)
  const description = Object.hasOwn(descriptions, title)
    ? descriptions[title as keyof typeof descriptions]
    : '[placeholder]'
  const [duration, setDuration] = useState(0)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const toggle = async () => {
    const player = audio.current!
    if (!player.paused) return player.pause()
    setError(false)
    onPlay(player)
    try { await player.play() }
    catch (err) { if ((err as Error).name !== 'AbortError') setError(true) }
  }

  return <li className="song" data-playing={playing}>
    <audio ref={audio} preload={active ? 'metadata' : 'none'} src={src}
      onDurationChange={({currentTarget}) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onTimeUpdate={({currentTarget}) => setTime(currentTarget.currentTime)}
      onEnded={({currentTarget}) => { currentTarget.currentTime = 0; setTime(0) }}
      onError={() => setError(true)}/>
    <button onClick={toggle} aria-label={(playing ? 'Pause ' : 'Play ') + title}>
      {playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}
    </button>
    <div>
      <div className="song-title" title={title}>{title}</div>
      {description && <div className="song-description">{description}</div>}
    </div>
    {error ? <small role="alert">Unavailable</small> : <>
      <label className="song-seek">
        <span aria-hidden="true" style={{ '--elapsed': (duration ? time / duration * 100 : 0) + '%' } as React.CSSProperties}/>
        <input type="range" min={0} max={duration} step={0.1} value={time} disabled={!duration}
          aria-label={'Seek ' + title} aria-valuetext={clock(time) + ' of ' + clock(duration)}
          onChange={event => { audio.current!.currentTime = event.target.valueAsNumber; setTime(event.target.valueAsNumber) }}/>
      </label>
      <small>{duration ? clock(playing || time ? time : duration) : '–:––'}</small>
    </>}
  </li>
}

export default function Music({ active }: { active: boolean }) {
  const player = useRef<HTMLAudioElement>()
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!active) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.current?.pause()
    })
    observer.observe(list.current!)
    return () => {
      observer.disconnect()
      player.current?.pause()
    }
  }, [active])
  return <div className="snippets" ref={list}>
    <header><h3>Songs I’ve written</h3><span>{demo ? 'Demo tracks' : tracks.length + (tracks.length === 1 ? ' track' : ' tracks')}</span></header>
    <ol aria-label="Music snippets" data-lenis-prevent={tracks.length > 3 || undefined}>
      {tracks.map(track => <Track key={track.src} {...track} active={active} onPlay={next => {
        if (player.current !== next) player.current?.pause()
        player.current = next
      }}/>)}
    </ol>
  </div>
}
