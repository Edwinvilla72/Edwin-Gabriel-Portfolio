import React, { useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { Article, request } from './content'
import { Reader } from './Reader'
import type { Mutate } from './Studio'

type Props = {
  initial: Article, initialPreview: boolean, busy: boolean, dirty: boolean,
  mutate: Mutate, onChange: () => void, exit: () => void, save: (item: Article) => Promise<void>
}

export default function Editor({ initial, initialPreview, mutate, save, dirty, busy, onChange, exit }: Props) {
  const [data,setData] = useState(initial)
  const [tags,setTags] = useState(initial.tags.join(', '))
  const [preview,setPreview] = useState(initialPreview)
  const [media,setMedia] = useState<string[]>([])
  const [error,setError] = useState('')
  const [uploading,setUploading] = useState(false)
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [2,3] }, link: { openOnClick:false } }), Image],
    content: initial.html,
    editorProps: { attributes: { 'aria-label':'Article body', role:'textbox' } },
    onUpdate: () => onChange()
  })
  React.useEffect(() => {
    request<string[]>('/admin/media').then(setMedia).catch(err => setError(err.message))
  }, [])
  React.useEffect(() => { editor?.setEditable(!busy, false) }, [busy, editor])
  if (!editor) return null

  function patch(values: Partial<Article>) { setData(d => ({ ...d,...values })); onChange() }
  const compose = (): Article => ({
    ...initial, ...data, id:initial.id, created:initial.created, updated:initial.updated, published:initial.published,
    slug:initial.published ? initial.slug : data.slug, status:initial.status,
    tags:tags.split(',').map(t => t.trim()).filter(Boolean), html:editor.getHTML()
  })
  const actions: [string, () => void][] = [
    ['H2', () => editor.chain().focus().toggleHeading({level:2}).run()],
    ['H3', () => editor.chain().focus().toggleHeading({level:3}).run()],
    ['Bold', () => editor.chain().focus().toggleBold().run()],
    ['Italic', () => editor.chain().focus().toggleItalic().run()],
    ['Underline', () => editor.chain().focus().toggleUnderline().run()],
    ['Bullets', () => editor.chain().focus().toggleBulletList().run()],
    ['Numbered', () => editor.chain().focus().toggleOrderedList().run()],
    ['Quote', () => editor.chain().focus().toggleBlockquote().run()],
    ['Link', () => {
      const href = prompt('Link URL (clear to remove)',editor.getAttributes('link').href || 'https://')
      if (href === null) return
      const chain = editor.chain().focus().extendMarkRange('link')
      if (href) chain.setLink({href}).run()
      else chain.unsetLink().run()
    }],
    ['Code', () => editor.chain().focus().toggleCode().run()],
    ['Code block', () => editor.chain().focus().toggleCodeBlock().run()],
    ['Undo', () => editor.chain().focus().undo().run()],
    ['Redo', () => editor.chain().focus().redo().run()]
  ]
  return <div className="editor">
    <div className="pub-actions">
      <button disabled={busy} onClick={exit}>← Dashboard</button>
      <span className="pub-meta">{initial.status} · {busy ? 'Saving…' : dirty || !initial.id ? 'Unsaved' : 'Saved'}</span>
      <button onClick={() => setPreview(v => !v)}>{preview ? 'Edit' : 'Preview'}</button>
      <button disabled={busy || uploading} onClick={() => save(compose())}>{initial.status === 'draft' ? 'Save draft' : 'Save changes'}</button>
      {initial.status === 'draft' && <button className="primary" disabled={busy || uploading}
        onClick={() => save({...compose(),status:'published'})}>Publish</button>}
    </div>
    {preview && <Reader article={compose()} preview/>}
    <fieldset hidden={preview} disabled={busy}>
      <input className="title-field" placeholder="Article title" aria-label="Article title" value={data.title}
        onChange={e => patch({title:e.target.value})}
        onBlur={() => { if (!data.slug) patch({slug:data.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}) }}/>
      <details open={!initial.id}>
        <summary>Article settings</summary>
        <div className="write-form">
          <label>Subtitle<input value={data.subtitle} onChange={e => patch({subtitle:e.target.value})}/></label>
          <label>Slug<input disabled={!!initial.published} value={data.slug} onChange={e => patch({slug:e.target.value})}/></label>
          <label>Excerpt<textarea rows={3} value={data.excerpt} onChange={e => patch({excerpt:e.target.value})}/></label>
          <label>Category<select disabled={!!initial.published} value={data.category}
            onChange={e => patch({category:e.target.value as Article['category']})}>
            <option value="personal">Personal</option><option value="professional">Professional</option>
          </select></label>
          <label>Tags, comma separated<input value={tags} onChange={e => {setTags(e.target.value);onChange()}}/></label>
          <label>SEO title<input value={data.seoTitle} onChange={e => patch({seoTitle:e.target.value})}/></label>
          <label>SEO description<textarea value={data.seoDescription} onChange={e => patch({seoDescription:e.target.value})}/></label>
        </div>
      </details>
      <details>
        <summary>Images and cover</summary>
        <input aria-label="Upload image" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={async e => {
          const file=e.target.files?.[0]
          if (!file) return
          e.target.value=''
          setUploading(true);setError('')
          try {
            const result = await mutate<{src:string}>('/media',file)
            setMedia(items => [result.src,...items])
          } catch(err) { setError((err as Error).message) }
          finally { setUploading(false) }
        }}/>
        {uploading && <p>Uploading…</p>}
        {error && <p role="alert">{error}</p>}
        {data.cover && <div className="pub-actions"><img width="110" src={data.cover} alt={data.alt}/>
          <label>Cover alt text<input value={data.alt} onChange={e => patch({alt:e.target.value})}/></label>
          <button onClick={() => patch({cover:'',alt:''})}>Remove cover</button></div>}
        {media.map(src => <div className="pub-actions" key={src}><img loading="lazy" src={src} alt="" width="90"/>
          <button onClick={() => patch({cover:src,alt:''})}>Use as cover</button>
          <button onClick={() => {
            const alt=prompt('Describe the image')
            if (alt?.trim()) editor.chain().focus().setImage({src,alt}).run()
          }}>Insert image</button>
          <button onClick={async () => {
            if (!confirm('Delete this image from storage?')) return
            try { await mutate('/media/' + src.split('/').pop(),{},'DELETE'); setMedia(m => m.filter(x => x!==src)) }
            catch(err) { setError((err as Error).message) }
          }}>Delete</button>
        </div>)}
      </details>
      <div className="toolbar">{actions.map(([label,action])=><button key={label} onClick={action}>{label}</button>)}</div>
      <EditorContent editor={editor}/>
    </fieldset>
  </div>
}
