import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Images, Layers, Scan, Trophy } from 'lucide-react'
import { type ProjectEntry } from '../components/projectsData'
import { Dock, accent, type Destination } from './Dock'
import { Cover, colors, ProfileAvatar } from './Library'
import { useJourney } from './useJourney'
import './project.css'

const notes: Record<string, { role?: string, engineering: string, result?: string }> = {
  'intelligent-browser-agents': {
    engineering: 'I managed a ten-person team and worked on full-stack development, interface design and the execution agent. Our browser agents extract information from the DOM and carry out a sequence of actions across web pages.',
    result: 'Intelligent Browser Agents was a finalist at the 2026 UCF Senior Design Showcase.'
  },
  savvy: {
    engineering: 'I designed the architecture for the entire system and specified the hardware it runs on. The dashboard follows each attendee across an event, so a presenter can replay a moment and see how individual reactions changed over time.',
    result: 'I took the working prototype through full deployment with a client.'
  },
  oasim: {
    engineering: 'I’m building OASim on my own. The first exercise asks you to predict where a cursor lands when it wraps around a terminal. Try the examples, then run your own solution against the tests.'
  },
  knw: {
    role: 'Full Stack Developer at Entertainment Technology Partners',
    engineering: 'I help lead the architecture and hardware decisions for knw. My work spans the React dashboards operators use during an event, the Next.js services behind them and the AWS Lambda and DynamoDB pipeline that supports reporting.'
  },
  shade: {
    role: 'AI Software Engineering Intern at Command Post Technologies',
    engineering: 'The simulation needs realistic background activity for a cyber range. SHADE uses software agents to model human behavior. My internship work included integrating agent workflows and dashboards for real-time analysis.'
  },
  oltrefoundry: {
    role: 'AI Software Engineering Intern at Command Post Technologies',
    engineering: 'Oltre Foundry brings simulation tools together for cyber range teams. One of those tools is SHADE, which generates activity that emulates human users.'
  },
  'finance-tracker': {
    engineering: 'A current balance only tells part of the story. FamFin puts scheduled transactions, paychecks, savings goals and debts together so you can plan around upcoming payments.'
  },
  'updated-personal-portfolio': {
    engineering: 'The original interface took cues from Wii channels. This version maps native scrolling to six chapters, with a separate horizontal library for browsing projects. Short screens and reduced motion use a vertical layout.'
  }
}

export default function Project({ project }: { project: ProjectEntry }) {
  const { viewport, track, active } = useJourney(false)
  const { slug, name, description, type, timeline, gallery, projectLinks, stack } = project
  const color = colors[slug] ?? 'purple'
  const note = notes[slug]
  const role = project.role ?? note?.role
  const back = '/?selected=' + slug + '#projects'
  const items: Destination[] = [
    { id: 'back', label: 'Back to projects', to: back, color: 'purple', icon: ArrowLeft },
    { id: 'overview', label: 'Overview', to: '#overview', color, icon: Scan }
  ]
  if (note) items.push({ id: 'engineering', label: 'Engineering', to: '#engineering', color: 'orange', icon: Layers })
  if (gallery?.length) items.push({ id: 'gallery', label: 'Gallery', to: '#gallery', color: 'yellow', icon: Images })
  if (note?.result) items.push({ id: 'result', label: 'Result', to: '#result', color: 'green', icon: Trophy })

  useEffect(() => {
    const previous = document.title
    document.title = name + ' — Edwin Gabriel'
    return () => { document.title = previous }
  }, [name])

  return <main className="eg eg-project" data-project={slug} style={accent(color)}>
    <header className="eg-case-header">
      <ProfileAvatar/>
      <Link className="eg-back" to={back}><ArrowLeft size={18}/> Project library</Link>
    </header>
    <div ref={viewport}>
      <div ref={track}>
        <section id="overview">
          <div>
            <span className="eg-meta">{type} · {timeline}</span>
            <h1>{name}</h1>
            <p>{description}</p>
            {role && <p><b>Role</b> · {role}</p>}
            <p className="eg-meta">{stack.join(' / ')}</p>
            <div className="eg-externals">
              {projectLinks?.map(link => <a key={link.href} className="eg-link" href={link.href}>{link.label}<ArrowUpRight size={18}/></a>)}
              {slug === 'updated-personal-portfolio' && <Link className="eg-link" to="/classic">Explore the original <ArrowUpRight size={18}/></Link>}
            </div>
          </div>
          <Cover project={project}/>
        </section>
        {note && <section id="engineering">
          <h2>Engineering<em>.</em></h2>
          <p>{note.engineering}</p>
          {slug === 'knw' && <Link className="eg-link" to="/projects/savvy">Explore Savvy <ArrowUpRight size={18}/></Link>}
          {slug === 'oltrefoundry' && <Link className="eg-link" to="/projects/shade">Explore SHADE <ArrowUpRight size={18}/></Link>}
        </section>}
        {!!gallery?.length && <section id="gallery">
          <h2>Gallery<em>.</em></h2>
          {gallery.map(image => <figure key={image.src} className={image.height > image.width ? 'portrait' : undefined}
            style={{ '--image-ratio': image.width / image.height, '--image-width': image.width + 'px' } as React.CSSProperties}>
            <a href={image.src} aria-label={'Open full size image of ' + image.alt}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async"/>
            </a>
            <figcaption>{image.alt}</figcaption>
          </figure>)}
        </section>}
        {note?.result && <section id="result"><h2>Result<em>.</em></h2><p>{note.result}</p></section>}
      </div>
    </div>
    <Dock items={items} active={active}/>
  </main>
}
