import { backup } from 'node:sqlite'
import { join } from 'node:path'
import { directory,openStore } from './store.mjs'
import { existsSync } from 'node:fs'
if (!existsSync(join(directory,'writing.sqlite'))) throw Error('No database found.')
const target=join(directory,'backup-'+Date.now()+'.sqlite')
const db=openStore()
await backup(db,target)
db.close()
console.log(target)
