// Poke Azyd by opening an issue. Only the GitHub name of whoever opened it is ever used, never what they typed.
import { readFileSync, writeFileSync } from 'node:fs'
import { FONTS, at, cell, each, film, grid, hash, mini, put, save, svg, word } from './wall.mjs'
export const TITLE = 'Poke Azyd'
export function apply(state, issues) {
  const done = []; let { count, last } = state
  for (const { number, title, user } of issues) {
    const who = user?.login ?? ''; if (title !== TITLE || !/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(who)) continue
    count++; last = who; done.push({ number, count })
  }
  return { state: { count, last }, done }
}
const PH = ['w....', 'ww...', 'www..', 'wwww.', 'wwwww', 'ww...', 'w....'] // a pointer, tip to the upper left
function act(w, h, ax) { return (t) => {
  const g = grid(w, h), k = t % 5, hit = k > 1.5 && k < 1.75 || k > 2.05 && k < 2.3, near = k < 1 ? 1 : k < 1.5 ? 1 - (k - 1) / .5 : k < 2.4 ? (hit ? 0 : .25) : Math.min(1, .25 + (k - 2.4) / .5)
  const x = ax - (hit ? 1 : 0); mini(g, x, h - 12, k < 1 ? { look: 0, mood: t > 5.5 && t < 5.7 ? 'shut' : 'open' } : k < 1.5 ? { look: 1 } : k < 2.6 ? { mood: 'squint', mouth: 'wide' } : k < 4.3 ? { mood: 'happy', mouth: 'grin' } : {})
  if (near < 1) PH.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && ax + 10 + Math.round(near * 10) + i < w && put(g, ax + 10 + Math.round(near * 10) + i, h - 8 + j, c)))
  return g
} }
export function poke({ count, last }, ink, calm, phone) {
  const says = last ? `${last} poked me. ${count === 1 ? 'That was the first one.' : `${count} pokes so far.`}` : 'Nobody has poked me yet.'
  const W = phone ? 27 : 53, H = phone ? 28 : 17, AW = phone ? 27 : 22, AH = 14
  const a = film(AW, AH, 10, act(AW, AH, phone ? 5 : 2), ink, { still: calm ? 3 : undefined, oy: phone ? 1 : 2, fps: 10 })
  const mx = phone ? 1 : 22, my = phone ? 16 : 3, mw = phone ? 25 : 30, w = word(says), run = mw + w.w + 2, secs = run * .11
  const tx = phone ? 6 : 356, ty = phone ? 432 - 24 : 222
  const inWords = (x, y) => phone ? y > 24 && y < 27 : x > 21 && x < 52 && y > 11 && y < 16
  let s = ''; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!(x < AW && y >= (phone ? 1 : 2) && y < (phone ? 1 : 2) + AH) && !inWords(x, y)) s += cell(x, y, `fill="${ink[0]}"`)
  const still = calm ? word(last ? `${last}`.slice(0, 5) : 'poke') : w
  s += `<clipPath id="c"><rect x="${mx * 16}" y="${my * 16}" width="${mw * 16}" height="128"/></clipPath><g clip-path="url(#c)"><g class="${calm ? '' : 'run'}">${still.dots.map(([x, y]) => cell(x + mx + (calm ? 0 : mw), y + my, `fill="${ink[4]}"`)).join('')}</g></g>`
  const css = FONTS + a.css + (calm ? '' : `.run{animation:run ${secs.toFixed(1)}s steps(${run}) ${(-mw * .11).toFixed(1)}s infinite}@keyframes run{to{transform:translateX(-${run * 16}px)}}`)
  const text = phone ? `<text x="${tx}" y="430" style="font:30px M,serif" fill="${ink.link}">Poke him</text>` : `<text x="${tx}" y="${ty}" style="font:32px M,serif" fill="${ink.link}">Poke him</text><text x="${tx}" y="${ty + 30}" style="font:24px A,sans-serif" fill="${ink.soft}">He will say your name next.</text>`
  return svg(W, H, 'Azyd getting poked, with the last person who did it running past', css, s + a.body + text)
}
export const draw = (state) => each((ink, calm, f) => { save('poke-wide' + f, poke(state, ink, calm, false)); save('poke-phone' + f, poke(state, ink, calm, true)) })
const api = async (path, method = 'GET', body) => {
  const r = await fetch(`${process.env.GITHUB_API_URL ?? 'https://api.github.com'}/repos/${process.env.GITHUB_REPOSITORY}/${path}`, { method, headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json' }, body: body && JSON.stringify(body) })
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${await r.text()}`)
  return r.json()
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const file = at('pokes.json'), list = `${process.env.RUNNER_TEMP}/done.json`, now = JSON.parse(readFileSync(file, 'utf8')), mode = process.argv[2]
  if (mode === 'write') { // every open poke, so one that arrived during another run is never lost
    const { state, done } = apply(now, (await api('issues?state=open&sort=created&direction=asc&per_page=100')).filter((i) => !i.pull_request))
    if (done.length) writeFileSync(file, JSON.stringify(state, null, 2) + '\n')
    draw(state); writeFileSync(list, JSON.stringify(done))
  } else if (mode === 'reply') for (const { number, count } of JSON.parse(readFileSync(list, 'utf8'))) {
    await api(`issues/${number}/comments`, 'POST', { body: `Ow. That was poke number ${count}. Azyd is saying your name now: https://github.com/${process.env.GITHUB_REPOSITORY_OWNER}. GitHub can take a few minutes to show it.` })
    await api(`issues/${number}`, 'PATCH', { state: 'closed', state_reason: 'completed' })
  } else draw(now)
}
