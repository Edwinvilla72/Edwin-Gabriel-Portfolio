import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Frame } from './Frame'
import { Article, articlePath, dateLabel, request } from './content'

const Reader = React.lazy(() => import('./Reader').then(module => ({ default: module.Reader })))
const intro = { title: 'Things worth', emphasis: 'writing about.', description: 'Software, engineering, creativity, and everything in between.' }

export default function Blog() {
  const { section, slug } = useParams()
  const [articles, setArticles] = useState<Article[]>()
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')
  useEffect(() => {
    let live = true
    const load = async () => {
      try {
        const result = slug ? [await request<Article>('/articles/' + section + '/' + encodeURIComponent(slug))]
          : await request<Article[]>('/articles')
        if (live) setArticles(result)
      } catch (err) { if (live) setError((err as Error).message) }
    }
    load()
    return () => { live = false }
  }, [section, slug])

  const back = slug ? '/blog/' + section : '/'
  const list = articles?.filter(a => (!section || a.category === section) && (!tag || a.tags.includes(tag)) &&
    [a.title, a.subtitle, a.excerpt, ...a.tags].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const tags = [...new Set(articles?.flatMap(a => a.tags))]

  return <Frame back={back} label={slug ? 'Back to entries' : 'Home'}>
    {error ? <div role="alert">{error} <Link className="eg-link" to="/blog">All writing</Link></div>
      : !articles ? <p role="status">Loading writing…</p>
      : slug ? <><React.Suspense fallback={<p>Opening article…</p>}><Reader article={articles[0]}/></React.Suspense>
        <Link className="eg-link" to="/blog">All writing <ArrowUpRight/></Link></>
      : <>
        <h1 className="pub-title">{intro.title}<br/><em>{intro.emphasis}</em></h1>
        <p className="deck">{intro.description}</p>
        <nav className="pub-filters" aria-label="Filter articles">
          {['','personal','professional'].map(c => <Link key={c} className="eg-link" aria-current={c === (section || '') ? 'page' : undefined}
            to={c ? '/blog/' + c : '/blog'}>{c || 'All'}</Link>)}
          {!!tags.length && <select aria-label="Filter by tag" value={tag} onChange={e => setTag(e.target.value)}>
            <option value="">All tags</option>{tags.map(t => <option key={t}>{t}</option>)}
          </select>}
          <input type="search" aria-label="Search writing" placeholder="Search writing" value={search} onChange={e => setSearch(e.target.value)}/>
        </nav>
        <div className="pub-index">
          {list?.map(a => <Link to={articlePath(a)} key={a.id}>
            <span className="pub-meta">{a.originalDate || dateLabel(a.published!)}<br/>{a.category}</span>
            <div><h2>{a.title}</h2><p>{a.excerpt}</p></div>
            {a.cover && <img src={a.cover} alt={a.alt} loading="lazy"/>}<ArrowUpRight aria-hidden/>
          </Link>)}
          {!list?.length && <p role="status">No articles match this selection.</p>}
        </div>
      </>}
  </Frame>
}
