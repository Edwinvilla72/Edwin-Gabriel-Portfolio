import { openStore,initialize } from './store.mjs'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
if (!process.stdin.isTTY) throw Error('Run setup in a terminal.')
const db=openStore()
if (db.prepare('SELECT id FROM admin').get()) throw Error('Already initialized.')
const input=createInterface({input:process.stdin,terminal:true,output:new Writable({write(chunk,encoding,done){done()}})})
try {
  console.log('Enter your administrator password (16–256 characters, hidden)')
  const password=await input.question('')
  console.log('Repeat password')
  if (password!==await input.question('')) throw Error('Passwords differ.')
  await initialize(db,password)
  console.log('Account initialized.')
} finally {
  input.close()
  db.close()
}
