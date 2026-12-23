import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { createHash,randomBytes,randomUUID } from 'node:crypto'
import { parseCookie } from 'cookie'
import argon2 from 'argon2'
import sharp from 'sharp'
import { change,fail } from './article.mjs'

const random=()=>randomBytes(32).toString('hex')
const digest=value=>createHash('sha256').update(value).digest('hex')
const prefix='/api/media/'

export function createApp(db,origin) {
  const secure=origin.startsWith('https://')
  if (new URL(origin).origin!==origin || (!secure && (process.env.NODE_ENV==='production' ||
    !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)))) throw Error('Set SITE_ORIGIN to the exact HTTPS site origin.')
  const cookie=secure ? '__Host-studio' : 'studio'
  const options={httpOnly:true,secure,sameSite:'strict',path:'/'}
  const app=express()
  app.use(helmet(),(req,res,next)=>{
    res.set('Cache-Control','private, no-store')
    if (!['GET','HEAD'].includes(req.method) && req.get('origin')!==origin) fail(403,'Request rejected.')
    next()
  })
  function session(req) {
    const key=digest(parseCookie(req.headers.cookie || '')[cookie] || '')
    return db.prepare('SELECT * FROM sessions WHERE token=? AND expires>?').get(key,Date.now())
  }
  app.get('/api/articles',(_,res)=>{
    const rows=db.prepare("SELECT json_remove(data,'$.html') AS summary FROM articles WHERE status='published' ORDER BY json_extract(data,'$.published') DESC").all()
    res.json(rows.map(row=>JSON.parse(row.summary)))
  })
  app.get('/api/articles/:category/:slug',(req,res)=>{
    const item=db.prepare("SELECT data FROM articles WHERE status='published' AND slug=? AND json_extract(data,'$.category')=?").get(req.params.slug,req.params.category)
    if (!item) fail(404,'Article unavailable.')
    res.json(JSON.parse(item.data))
  })
  app.get(prefix+':name',(req,res)=>{
    const {name}=req.params
    if (!session(req) && !db.prepare("SELECT 1 FROM refs JOIN articles ON article=id WHERE name=? AND status='published'").get(name)) fail(404,'Image unavailable.')
    const row=db.prepare('SELECT bytes FROM media WHERE name=?').get(name)
    if (!row) fail(404,'Image unavailable.')
    res.type('webp').send(Buffer.from(row.bytes))
  })
  const admin=express.Router()
  app.use('/api/admin',admin)
  admin.post('/login',rateLimit({windowMs:900000,limit:8,skipSuccessfulRequests:true,
    message:{error:'Try again later.'}}),express.json({limit:'4kb'}),async(req,res)=>{
    const user=db.prepare('SELECT hash FROM admin').get()
    const password=req.body?.password
    if (req.get('X-Studio')!=='login' || !user || typeof password!=='string' || password.length>256 ||
        !await argon2.verify(user.hash,password)) fail(401,'Sign-in failed.')
    const token=random(),csrf=random(),maxAge=8*3600000
    db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now())
    db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token),csrf,Date.now()+maxAge)
    res.cookie(cookie,token,{...options,maxAge}).json({csrf})
  })
  admin.use((req,res,next)=>{
    const current=session(req)
    if (!current) fail(401,'Sign in again to continue.')
    if (!['GET','HEAD'].includes(req.method) && req.get('X-Studio')!==current.csrf) fail(403,'Request rejected.')
    res.locals.session=current
    next()
  })
  admin.get('/session',(_,res)=>res.json({csrf:res.locals.session.csrf}))
  admin.post('/logout',(_,res)=>{
    db.prepare('DELETE FROM sessions WHERE token=?').run(res.locals.session.token)
    res.clearCookie(cookie,options).json({ok:true})
  })
  admin.get('/articles',(_,res)=>res.json(db.prepare("SELECT data FROM articles ORDER BY json_extract(data,'$.updated') DESC").all().map(row=>JSON.parse(row.data))))
  admin.get('/media',(_,res)=>res.json(db.prepare('SELECT name FROM media ORDER BY rowid DESC').all().map(row=>prefix+row.name)))
  admin.post('/media',express.raw({type:['image/jpeg','image/png','image/webp'],limit:'6mb',inflate:false}),async(req,res)=>{
    if (!Buffer.isBuffer(req.body)) fail(415,'Use JPEG, PNG or WebP.')
    let bytes
    try {
      const input=sharp(req.body,{limitInputPixels:25000000})
      const { format,pages }=await input.metadata()
      if (!['png','jpeg','webp'].includes(format) || !req.is('image/'+format) || pages>1) throw Error()
      bytes=await input.rotate().resize(2200,2200,{fit:'inside',withoutEnlargement:true}).webp({quality:86}).toBuffer()
    } catch { fail(415,'Use a valid still image up to 25 megapixels.') }
    if (!session(req)) fail(401,'Session expired.')
    const name=randomUUID()+'.webp'
    db.prepare('INSERT INTO media VALUES(?,?)').run(name,bytes)
    res.json({src:prefix+name})
  })
  admin.delete('/media/:name',(req,res)=>{
    if (db.prepare('SELECT 1 FROM refs WHERE name=?').get(req.params.name)) fail(409,'Image still in use.')
    db.prepare('DELETE FROM media WHERE name=?').run(req.params.name)
    res.json({ok:true})
  })
  admin.use(express.json({limit:'1mb',inflate:false}))
  const save=(req,res)=>res.json(change(db,req))
  admin.post('/articles',save)
  admin.put('/articles/:id',save)
  admin.delete('/articles/:id',save)
  app.use((req,res)=>res.status(404).json({error:'Not found.'}))
  app.use((err,req,res,next)=>{
    const status=err.status || 500
    if (status>=500) console.error('Writing request failed',err.code || err.name)
    res.status(status).json({error:err.publicMessage || (status===413 ? 'File too large.' : 'Request failed.')})
  })
  return app
}
