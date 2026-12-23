import { openStore,migrate } from './store.mjs'
const db=openStore()
console.log('Imported articles',migrate(db))
db.close()
