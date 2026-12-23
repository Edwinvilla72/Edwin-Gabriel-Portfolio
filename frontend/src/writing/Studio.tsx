import React, { useEffect, useState } from 'react'
import { accent } from '../portfolio/Dock'
import { Article, blank, dateLabel, request } from './content'
import './studio.css'

const Editor = React.lazy(() => import('./Editor'))

type Session = { csrf: string }
export type Mutate = <T>(path: string, body: unknown, method?: string) => Promise<T>

export default function Studio() {
  const [session, setSession] = useState<Session>()
  const [items, setItems] = useState<Article[]>([])
  const [edit, setEdit] = useState<Article>()
  const [preview, setPreview] = useState(false)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [checking, setChecking] = useState(true)

  async function run(task: () => Promise<void>) {
    if (busy) return
    setBusy(true)
    setNotice('')
    try { await task() }
    catch (err) { setNotice((err as Error).message) }
    finally { setBusy(false) }
  }
  const mutate: Mutate = (path, body, method = 'POST') => {
    const upload = body instanceof File
    return request('/admin' + path, { method, headers: {
      'Content-Type': upload ? body.type : 'application/json', 'X-Studio': session?.csrf || 'login'
    }, body: upload ? body : JSON.stringify(body) })
  }

  useEffect(() => {
    request<Session>('/admin/session').then(setSession).catch(() => {}).finally(() => setChecking(false))
  }, [])
  useEffect(() => {
    if (!session) return
    let live = true
    request<Article[]>('/admin/articles').then(rows => { if (live) setItems(rows) })
      .catch(err => { if (live) setNotice(err.message) })
    return () => { live = false }
  }, [session])
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function open(item?: Article, asPreview = false) {
    if (dirty && !confirm('Discard unsaved changes?')) return
    setEdit(item)
    setDirty(false)
    setPreview(asPreview)
    setNotice('')
    window.scrollTo(0,0)
  }
  function save(item: Article) {
    return run(async () => {
      const saved = await mutate<Article>(item.id ? '/articles/' + item.id : '/articles', item, item.id ? 'PUT' : 'POST')
      setItems(rows => [saved, ...rows.filter(row => row.id !== saved.id)])
      if (edit) setEdit(saved)
      setDirty(false)
      setNotice(saved.status === 'published' ? 'Published.' : 'Draft saved.')
    })
  }
  const filtered = items.filter(a => (filter === 'all' || filter === a.status) &&
    [a.title, a.category, ...a.tags].join(' ').toLowerCase().includes(query.toLowerCase()))

  return <main className="eg workspace" style={accent('orange')}>
    <header className="pub-head">
      <div className="wordmark">eg<em>.</em> studio</div>
      {session && <button disabled={busy} onClick={() => {
        if (!dirty || confirm('Discard changes and sign out?')) run(async () => {
          await mutate('/logout', {})
          setEdit(undefined); setItems([]); setSession(undefined); setDirty(false)
        })
      }}>Log out</button>}
    </header>
    {notice && <p className="notice" role="status">{notice}</p>}
    {checking ? <p>Checking session…</p> : !session ?
      <form className="write-form" onSubmit={e => {
        e.preventDefault()
        const password = new FormData(e.currentTarget).get('password')
        run(async () => setSession(await mutate<Session>('/login', { password })))
      }}>
        <h1>Sign in.</h1>
        <label>Password<input type="password" name="password" required autoComplete="current-password"/></label>
        <button className="primary" disabled={busy}>Sign in</button>
      </form>
      : edit ? <React.Suspense fallback={<p>Opening editor…</p>}>
        <Editor initial={edit} mutate={mutate} save={save} dirty={dirty} onChange={() => setDirty(true)}
          exit={() => open()} busy={busy} initialPreview={preview}/>
      </React.Suspense> : <>
        <div className="pub-actions"><h1>Your writing.</h1><button className="primary" onClick={() => open(blank)}>New article</button></div>
        <div className="pub-filters">
          {['all','published','draft'].map(status =>
            <button key={status} aria-pressed={filter === status} onClick={() => setFilter(status)}>
              {status} · {items.filter(a => status === 'all' || a.status === status).length}
            </button>)}
          <input type="search" placeholder="Search articles" aria-label="Search articles" value={query} onChange={e => setQuery(e.target.value)}/>
        </div>
        {!filtered.length && <p>No matching articles.</p>}
        {filtered.map(a => <div className="studio-row" key={a.id}>
          <div><h2>{a.title}</h2><span className="pub-meta">{a.status} · Updated {dateLabel(a.updated)}</span></div>
          <div className="pub-actions">
            <button disabled={busy} onClick={() => open(a)}>Edit</button>
            <button disabled={busy} onClick={() => open(a,true)}>Preview</button>
            <button disabled={busy} onClick={() => {
              if (a.status === 'draft' || confirm('Remove this article from the public blog?'))
                save({...a, status:a.status === 'draft' ? 'published' : 'draft'})
            }}>{a.status === 'draft' ? 'Publish' : 'Unpublish'}</button>
            <button disabled={busy} onClick={() => {
              if (confirm('Permanently delete “' + a.title + '”?')) run(async () => {
                await mutate('/articles/' + a.id, { updated:a.updated }, 'DELETE')
                setItems(rows => rows.filter(r => r.id !== a.id))
                setNotice('Article deleted.')
              })
            }}>Delete</button>
          </div>
        </div>)}
      </>}
  </main>
}
