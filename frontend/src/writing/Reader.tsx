import React, { useEffect, useMemo, useRef } from 'react'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import css from 'highlight.js/lib/languages/css'
import 'highlight.js/styles/github-dark.css'
import { Article, dateLabel } from './content'
import './reading.css'

for (const [name, language] of Object.entries({ javascript, typescript, python, css })) {
  hljs.registerLanguage(name, language)
}

export function Reader({ article, preview = false }: { article: Article, preview?: boolean }) {
  const body = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const safe = useMemo(() => DOMPurify.sanitize(article.html, {
    ALLOWED_TAGS: ['p','h2','h3','strong','em','u','s','a','ul','ol','li','blockquote','pre','code','hr','br','img'],
    ALLOWED_ATTR: ['href','src','alt','title','start','class'],
    ALLOW_DATA_ATTR: false
  }), [article.html])
  useEffect(() => {
    body.current?.querySelectorAll<HTMLElement>('pre code').forEach(el => {
      if (!el.dataset.highlighted && el.textContent && el.textContent.length < 16000) hljs.highlightElement(el)
    })
  }, [safe])
  useEffect(() => {
    if (preview) return
    const previous = document.title
    const desc = document.querySelector<HTMLMetaElement>('meta[name=description]')
    const previousText = desc?.content
    document.title = article.seoTitle || article.title + ' — Edwin Gabriel'
    if (desc) desc.content = article.seoDescription || article.excerpt
    const update = () => {
      if (bar.current) bar.current.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + ')'
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      document.title = previous
      if (desc) desc.content = previousText || ''
    }
  }, [article, preview])
  return <article className="reader">
    {!preview && <div aria-hidden ref={bar} className="reading-progress"/>}
    <header>
      <div className="pub-meta">{article.category} / {article.originalDate || (article.published ? dateLabel(article.published) : 'Draft')}</div>
      <h1>{article.title || 'Untitled'}</h1>
      {article.subtitle && <p className="deck">{article.subtitle}</p>}
      <div className="byline">Edwin Gabriel Villanueva
        {article.published && article.updated.slice(0,10) > article.published.slice(0,10) && ' · Updated ' + dateLabel(article.updated)}
      </div>
      {article.tags.length > 0 && <p className="pub-meta">{article.tags.map(t => '#' + t).join('  ')}</p>}
    </header>
    {article.cover && <img className="cover" src={article.cover} alt={article.alt}/>}
    <div className="prose" key={safe} ref={body} dangerouslySetInnerHTML={{ __html: safe }}/>
  </article>
}
