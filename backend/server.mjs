import { openStore,migrate } from './store.mjs'
import { createApp } from './api.mjs'
const db=openStore()
console.log('Imported articles',migrate(db))
const port=Number(process.env.PORT || 4388)
createApp(db,process.env.SITE_ORIGIN || 'http://localhost:5173')
  .listen(port,'127.0.0.1',()=>console.log('Writing service on loopback',port))
