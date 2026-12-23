import sanitize from 'sanitize-html'
import { z } from 'zod'
import { randomUUID } from 'node:crypto'
import { transaction } from './store.mjs'

export function fail(status,message) {
  throw Object.assign(new Error(message),{status,publicMessage:message})
}

const image=/^\/api\/media\/[0-9a-f-]{36}\.webp$/
const field=z.string().trim().max(500)
const fields=z.object({
  title:field.min(1), subtitle:field, excerpt:z.string().trim().max(2000),
  slug:z.string().max(150).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  tags:z.array(z.string().trim().min(1).max(60)).max(25),
  category:z.enum(['personal','professional']), status:z.enum(['draft','published']),
  html:z.string().max(400000), cover:z.union([z.literal(''),z.string().regex(image)]),
  alt:field, seoTitle:field, seoDescription:field
})

export function change(db,{method,params,body}) {
  return transaction(db,()=>{
    const id=params.id || randomUUID()
    const row=db.prepare('SELECT data FROM articles WHERE id=?').get(id)
    if (!row && params.id) fail(404,'Article missing.')
    const old=row && JSON.parse(row.data)
    if (old && old.updated!==body?.updated) fail(409,'This article changed. Copy your edits before reloading.')
    if (method==='DELETE') {
      db.prepare('DELETE FROM articles WHERE id=?').run(id)
      return {ok:true}
    }
    const input=fields.safeParse(body)
    if (!input.success) fail(400,'Check article settings, title, slug and field lengths.')
    const a=input.data
    if (old?.published && (a.slug!==old.slug || a.category!==old.category)) fail(409,'Published paths are permanent.')
    if (db.prepare('SELECT id FROM articles WHERE slug=? AND id<>?').get(a.slug,id)) fail(409,'Slug already used.')
    const refs=new Set()
    if (a.cover) refs.add(a.cover)
    a.html=sanitize(a.html,{
      allowedTags:['p','h2','h3','strong','em','u','s','blockquote','a','ul','ol','li','br','hr','pre','code','img'],
      allowedAttributes:{a:['href','title'],img:['src','alt'],ol:['start'],code:['class']},
      allowedClasses:{code:[/^language-[a-z0-9-]+$/]},
      allowedSchemes:['https','http','mailto'],allowProtocolRelative:false,
      exclusiveFilter(frame) {
        if (frame.tag!=='img') return false
        if (!image.test(frame.attribs.src || '') || !frame.attribs.alt?.trim()) fail(400,'Use uploaded images with descriptions.')
        refs.add(frame.attribs.src)
        return false
      }
    })
    const publish=a.status==='published'
    if (publish && (!a.excerpt || !sanitize(a.html,{allowedTags:[]}).trim() || (a.cover && !a.alt))) {
      fail(400,'Add an excerpt, body text and a description for any cover.')
    }
    const updated=new Date(Math.max(Date.now(),old ? Date.parse(old.updated)+1 : 0)).toISOString()
    const saved={...a,id,updated,created:old?.created || updated,originalDate:old?.originalDate,
      published:old?.published || (publish ? updated : null)}
    db.prepare('INSERT INTO articles(id,data) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').run(id,JSON.stringify(saved))
    db.prepare('DELETE FROM refs WHERE article=?').run(id)
    for (const src of refs) {
      const name=src.split('/').pop()
      if (!db.prepare('SELECT name FROM media WHERE name=?').get(name)) fail(400,'Image missing.')
      db.prepare('INSERT INTO refs VALUES(?,?)').run(id,name)
    }
    return saved
  })
}
