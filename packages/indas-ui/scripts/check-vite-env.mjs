// Fails the build when the library reads a setting the Vite plugin does not define: in a Vite app
// that line would throw "process is not defined" and leave the page blank.
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { ENV_NAMES } from '../vite/index.js'

const dist = path.resolve(import.meta.dirname, '../dist')
const known = new Set([...ENV_NAMES, 'NODE_ENV'])
const missing = new Set()
for (const entry of readdirSync(dist, { recursive: true })) {
  // cjs/ repeats the same modules; web-components/ is already bundled for the browser.
  if (!entry.endsWith('.js') || /^(cjs|web-components)[\\/]/.test(entry)) continue
  for (const [, name] of readFileSync(path.join(dist, entry), 'utf8').matchAll(/process\.env\.(\w+)/g)) if (!known.has(name)) missing.add(name)
}
if (missing.size) {
  console.error(`vite/index.js: add ${[...missing].join(', ')} to ENV_NAMES (and to vite/index.d.ts)`)
  process.exit(1)
}
