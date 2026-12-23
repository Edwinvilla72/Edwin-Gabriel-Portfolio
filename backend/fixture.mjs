import { openStore,migrate,initialize } from './store.mjs'
import { createApp } from './api.mjs'
const db=openStore(':memory:')
migrate(db)
await initialize(db,process.env.STUDIO_TEST_PASSWORD)
createApp(db,'http://127.0.0.1:4396').listen(4389,'127.0.0.1')
