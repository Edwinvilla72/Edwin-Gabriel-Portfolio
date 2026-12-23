import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { mkdtempSync,rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { backup } from 'node:sqlite'
import sharp from 'sharp'
import { createApp } from './api.mjs'
import { openStore,initialize,migrate } from './store.mjs'
import { personalEntries,professionalEntries } from '../frontend/src/components/blog/blogEntries.ts'

test('migration, private editing, media, publishing and persistence',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'writing-test-'))
  let db=openStore(dir)
  const origin='http://localhost:5173'
  const server=createApp(db,origin).listen(0,'127.0.0.1')
  t.after(()=>{server.close();db.close();rmSync(dir,{force:true,recursive:true})})
  await once(server,'listening')
  assert.equal(migrate(db),4)
  assert.equal(migrate(db),0)
  const password=randomUUID()
  await initialize(db,password)
  let cookie='',csrf='login'
  async function call(path,method='GET',body,expected=200,privateRequest=true) {
    const headers={origin,'Content-Type':Buffer.isBuffer(body)?'image/png':'application/json'}
    if (privateRequest) Object.assign(headers,{cookie,'X-Studio':csrf})
    const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+path,{
      method,headers,body:Buffer.isBuffer(body)?body:JSON.stringify(body)
    })
    if (path==='admin/login' && r.ok) {
      assert.match(r.headers.get('set-cookie'),/HttpOnly.*SameSite=Strict/i)
      cookie=r.headers.get('set-cookie').split(';')[0]
    }
    const data=r.headers.get('content-type').includes('json')?await r.json():await r.arrayBuffer()
    assert.equal(r.status,expected,path+' '+data.error)
    return data
  }
  for (const [category,entries] of Object.entries({personal:personalEntries,professional:professionalEntries})) {
    for (const entry of entries) {
      const item=await call('articles/'+category+'/'+entry.slug)
      assert.equal(item.originalDate,entry.date)
      assert.equal(item.title,entry.title)
      assert.equal(item.excerpt,entry.excerpt)
      assert.deepEqual(item.html.slice(3,-4).split('</p><p>').map(text=>text.replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&')),entry.content)
    }
  }
  await call('admin/articles','POST',{},401)
  await call('admin/login','POST',{password:randomUUID()},401)
  const login=await call('admin/login','POST',{password})
  await call('admin/articles','POST',{},403)
  csrf=login.csrf
  await call('admin/media','POST',Buffer.from('<svg/>'),415)
  const png=await sharp({create:{width:10,height:10,channels:3,background:'red'}}).png().toBuffer()
  const {src}=await call('admin/media','POST',png)
  const media=src.slice(5)
  const input={...(await call('admin/articles'))[0],slug:'sample',cover:src,alt:'red',status:'draft',
    html:'<p onclick="bad()">Paragraph</p><script>danger</script><a href="javascript:bad()">link</a>'}
  const draft=await call('admin/articles','POST',input)
  assert.doesNotMatch(draft.html,/onclick|script|danger/)
  const path='admin/articles/'+draft.id
  const url='articles/'+draft.category+'/sample'
  await call('admin/articles','POST',input,409)
  await call(url,'GET',undefined,404,false)
  await call(media,'GET',undefined,404,false)
  const edit=await call(path,'PUT',{...draft,html:'<p>New</p><img src="'+src+'" alt="red">',cover:''})
  await call(path,'PUT',draft,409)
  const live=await call(path,'PUT',{...edit,status:'published'})
  assert.equal((await call(url)).html,live.html)
  await call(media,'GET',undefined,200,false)
  await call('admin/'+media,'DELETE',{},409)
  const changed=await call(path,'PUT',{...live,title:'Changed'})
  assert.equal((await call(url)).title,'Changed')
  await call(path,'PUT',{...changed,status:'draft'})
  await call(url,'GET',undefined,404,false)
  await call(media,'GET',undefined,404,false)
  await call('admin/logout','POST',{})
  await call('admin/session','GET',undefined,401)
  csrf='login'
  await call('admin/login','POST',{password})
  db.exec('UPDATE sessions SET expires=0')
  await call('admin/articles','GET',undefined,401)
  await backup(db,join(dir,'snapshot.sqlite'))
  db.close()
  db=openStore(dir)
  assert.equal(migrate(db),0)
  assert.equal(db.prepare('SELECT count(*) AS n FROM articles').get().n,5)
  assert.equal(db.prepare('SELECT count(*) AS n FROM media').get().n,1)
})
