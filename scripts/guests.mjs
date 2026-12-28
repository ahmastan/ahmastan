// People ask to be written on the window by opening an issue. Only their GitHub name is ever used, never what they typed.
import { readFileSync, writeFileSync } from 'node:fs'
import { draw } from './fog.mjs'
export const WRITE = 'Write my name on the window', WIPE = 'Wipe my name off the window'
const KEEP = 60
/** Newest first, one place each. */
export function apply(names, issues) {
  const done = []
  for (const { number, title, user } of issues) {
    const what = title === WRITE ? 'written' : title === WIPE ? 'wiped' : null, who = user?.login ?? ''
    if (!what || !/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(who)) continue
    names = names.filter((n) => n.toLowerCase() !== who.toLowerCase()); if (what === 'written') names.unshift(who)
    done.push({ number, what })
  }
  return { names: names.slice(0, KEEP), done }
}
const api = async (path, method = 'GET', body) => {
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/${path}`, { method, headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json' }, body: body && JSON.stringify(body) })
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${await r.text()}`)
  return r.json()
}
const file = new URL('../guests.json', import.meta.url), list = `${process.env.RUNNER_TEMP}/done.json`
if (process.argv[2] === 'write') { // every open request, so one that arrived during another run is never lost
  const { names, done } = apply(JSON.parse(readFileSync(file, 'utf8')).names, (await api('issues?state=open&sort=created&direction=asc&per_page=100')).filter((i) => !i.pull_request))
  if (done.length) writeFileSync(file, JSON.stringify({ names }, null, 2) + '\n')
  draw() // always, so a name taken out of guests.json by hand leaves the glass too
  writeFileSync(list, JSON.stringify(done))
}
if (process.argv[2] === 'reply') for (const { number, what } of JSON.parse(readFileSync(list, 'utf8'))) {
  await api(`issues/${number}/comments`, 'POST', { body: what === 'written' ? `Your name is in the fog now: https://github.com/${process.env.GITHUB_REPOSITORY_OWNER}. GitHub can take a few minutes to show it.\n\nTo wipe it off, open an issue called "${WIPE}".` : 'Wiped clean.' })
  await api(`issues/${number}`, 'PATCH', { state: 'closed', state_reason: 'completed' })
}
