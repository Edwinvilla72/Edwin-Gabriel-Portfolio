import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import argon2 from 'argon2'
import { personalEntries, professionalEntries } from '../frontend/src/components/blog/blogEntries.ts'

export const directory = process.env.BLOG_DATA_DIR || join(homedir(), '.edwin-writing')

export function openStore(dir = directory) {
  if (dir!==':memory:') mkdirSync(dir, { recursive:true, mode:0o700 })
  const db = new DatabaseSync(dir===':memory:' ? dir : join(dir,'writing.sqlite'))
  db.exec(`
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS admin(id INTEGER PRIMARY KEY CHECK(id=1), hash TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, csrf TEXT, expires INTEGER);
    CREATE TABLE IF NOT EXISTS articles(
      id TEXT PRIMARY KEY, data TEXT NOT NULL,
      slug TEXT GENERATED ALWAYS AS (json_extract(data,'$.slug')) UNIQUE,
      status TEXT GENERATED ALWAYS AS (json_extract(data,'$.status'))
    );
    CREATE TABLE IF NOT EXISTS media(name TEXT PRIMARY KEY, bytes BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS refs(
      article TEXT REFERENCES articles(id) ON DELETE CASCADE,
      name TEXT REFERENCES media(name), PRIMARY KEY(article,name)
    );
  `)
  return db
}

export function transaction(db,fn) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const value=fn()
    db.exec('COMMIT')
    return value
  } catch(error) {
    db.exec('ROLLBACK')
    throw error
  }
}

export function migrate(db) {
  return transaction(db,()=>{
    if (db.prepare('PRAGMA user_version').get().user_version >= 1) return 0
    const insert=db.prepare('INSERT INTO articles(id,data) VALUES(?,?)')
    let count=0
    for (const [category,entries] of Object.entries({personal:personalEntries, professional:professionalEntries})) {
      for (const {title,slug,date,excerpt,content} of entries) {
        const published=new Date(date.replace('Febrary','February')+' UTC').toISOString()
        const html=content.map(p=>'<p>'+p.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</p>').join('')
        const id=randomUUID()
        insert.run(id,JSON.stringify({id,title,slug,excerpt,category,html,originalDate:date,
          created:published,updated:published,published,status:'published',
          subtitle:'',tags:[],cover:'',alt:'',seoTitle:'',seoDescription:''}))
        count++
      }
    }
    db.exec('PRAGMA user_version=1')
    return count
  })
}

export async function initialize(db,password) {
  if (!password || password.trim().length<16 || password.length>256) throw Error('Use 16 to 256 characters.')
  const hash=await argon2.hash(password,{type:argon2.argon2id,memoryCost:65536,timeCost:3,parallelism:1})
  db.prepare('INSERT INTO admin VALUES(1,?)').run(hash)
}
