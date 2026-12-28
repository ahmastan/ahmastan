// GitHub keeps old pictures for a while. A new number on the address makes it fetch the new one.
import { readFileSync, writeFileSync } from 'node:fs'
const file = new URL('../README.md', import.meta.url), v = Math.floor(Date.now() / 1000)
writeFileSync(file, readFileSync(file, 'utf8').replace(/(ride\/(?:fog|city)-[wt](?:-calm)?\.svg\?v=)\d+/g, `$1${v}`))
