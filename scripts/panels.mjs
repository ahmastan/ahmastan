// The parts that only change when I change them: the hello, the three projects and the links.
import { FONTS, box, cell, each, film, grid, hash, mini, put, save, svg } from './wall.mjs'
const AW = 27, AH = 17, ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t) }
const CUR = ['w..', 'ww.', 'www', 'w..']
const cursor = (g, x, y) => CUR.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, x + i, y + j, c)))
// Rubriqly: he reads an essay and marks every line
const LINES = [9, 7, 9, 8, 5, 9], GOOD = [1, 1, 0, 1, 0, 1]
function essay(t) {
  const g = grid(AW, AH), up = t > 9.2 ? Math.round(ease((t - 9.2) / .8) * 17) : 0, row = Math.floor((t - .8) / 1.15), done = t > 7.8
  for (const [oy, fresh] of [[1 - up, false], [18 - up, true]]) {
    if (oy > AH) continue
    box(g, 1, oy, 13, 15, 'p'); put(g, 13, oy, '0')
    LINES.forEach((n, i) => { const p = fresh ? 0 : ((t - .8 - i * 1.15) / .8) * n; for (let k = 0; k < n; k++) put(g, 3 + k, oy + 2 + i * 2, k < p ? (GOOD[i] ? 't' : 'y') : 'i') })
  }
  const sweep = ((t - .8) % 1.15) / .8
  mini(g, 15, 5, done ? { mood: 'happy', mouth: 'grin' } : { look: t > .6 && sweep < .55 ? -1 : 0, dip: row > 3 ? 1 : 0, mood: (t > 3.9 && t < 4.1) ? 'shut' : 'open' })
  LINES.forEach((_, i) => { if (t > .8 + i * 1.15 + .8 && t < 9.4) put(g, 17 + i + (i > 2 ? 1 : 0), 2, GOOD[i] ? 't' : 'y') })
  return g
}
// Zephdeck: touch the corner and the panel drops out
function deck(t) {
  const g = grid(AW, AH); box(g, 0, 0, 27, 15, 'u'); box(g, 1, 1, 25, 13, 's'); box(g, 1, 1, 25, 1, 'i'); box(g, 11, 15, 5, 1, 'u'); box(g, 9, 16, 9, 1, 'u')
  for (let i = 0; i < 9; i++) put(g, 9 + i, 13, ['b', 't', 'y', '3'][i % 4])
  box(g, 3, 4, 7, 6, '1'); box(g, 3, 4, 7, 1, '3')
  const o = t < 1.2 ? 0 : t < 1.7 ? (t - 1.2) / .5 : t < 8.9 ? 1 : Math.max(0, 1 - (t - 8.9) / .4), w = Math.round(o * 13), h = Math.round(o * 12)
  if (w) {
    box(g, 26 - w, 1, w, h, 'f'); if (o === 1) {
      if (t < 4.2) mini(g, 14, 1, { look: t < 2.6 ? -1 : 0, mood: t > 3.2 && t < 3.4 ? 'shut' : 'open', mouth: t > 3.4 ? 'grin' : 'bar' })
      else if (t < 6.3) [8, 6, 9, 5].forEach((n, i) => { for (let k = 0; k < n; k++) if ((t - 4.4) * 22 > k + i * 9) put(g, 15 + k, 3 + i * 2, i ? 'p' : 'y') })
      else { // snake
        const path = []; for (let x = 0; x < 11; x++) path.push([x, 2]); for (let y = 3; y < 7; y++) path.push([10, y]); for (let x = 9; x > 1; x--) path.push([x, 6]); for (let y = 7; y < 10; y++) path.push([2, y]); for (let x = 3; x < 9; x++) path.push([x, 9])
        const head = Math.floor((t - 6.3) * 12), ate = head >= 14
        put(g, 14 + (ate ? 8 : 10), 1 + (ate ? 9 : 6), 'y'); for (let k = 0; k < (ate ? 8 : 5); k++) { const p = path[head - k]; if (p) put(g, 14 + p[0], 1 + p[1], k ? 't' : 'w') }
      }
    }
  }
  const go = t < 1.1 ? ease(t / 1.1) : t < 8.2 ? 1 : 1 - ease((t - 8.2) / .8); if (t < 2 || t > 8.2) cursor(g, 8 + go * 16, 10 - go * 9)
  return g
}
// Zephorget: each listing waits for its tick, and then he eats it
const REC = [[7, 5], [6, 7], [7, 4]]
function forget(t) {
  const g = grid(AW, AH); let chew = false, reach = false
  REC.forEach(([a, b], i) => {
    const y = 1 + i * 6, t0 = .9 + i * 2.4, back = t > 9.2; if (back && hash(i, Math.floor(t * 10), 3) > (t - 9.1) * 1.4) return
    const bits = []; for (let q = 0; q < 3; q++) for (let p = 0; p < 3; p++) bits.push([p, q, 'y'])
    for (let k = 0; k < a; k++) bits.push([4 + k, 0, 'p']); for (let k = 0; k < b; k++) bits.push([4 + k, 2, 'i'])
    if (t > t0 && t < t0 + .85) { put(g, 12, y + 1, 't'); put(g, 13, y + 2, 't'); put(g, 14, y + 1, 't'); put(g, 15, y, 't') }
    for (const [x, q, c] of bits) {
      const d = back ? 0 : (t - t0 - .85 - (11 - x) * .045 - hash(x, q, i) * .12) / .5; if (d >= 1) continue
      const e = Math.max(0, d) ** 1.6; put(g, 1 + x + (21 - x) * e, y + q + (12 - y - q) * e, c); if (d > 0) reach = true
    }
    if (t > t0 + 1.35 && t < t0 + 2.1) chew = true
  })
  const full = t > 8.1 && t < 9.4, row = Math.floor((t - .9) / 2.4)
  mini(g, 15, 5, full ? { mood: 'happy', mouth: 'grin' } : { look: -1, dip: row > 1 ? 1 : 0, mood: chew && !reach ? 'happy' : 'open', mouth: reach || (chew && Math.floor(t * 5) % 2) ? 'wide' : 'bar' })
  return g
}
const PROJECTS = [
  ['rubriqly', essay, 7.5, 'Rubriqly', ['Rubric-based essay feedback', 'that costs less than a', 'twentieth of a cent a check.'], 'TypeScript, React, PostgreSQL', 'rubriqly.com', 'Azyd reading an essay and marking each line'],
  ['zephdeck', deck, 3, 'Zephdeck', ['A Mac app that keeps utilities,', 'notes and games in a corner', 'of your screen.'], 'Swift, SwiftUI', 'zephydian.com/zephdeck', 'Azyd dropping out of the corner of a Mac screen, then a note, then a game'],
  ['zephorget', forget, 1.4, 'Zephorget', ['Gets your own Claude to take you', 'off people-search sites. Nothing', 'is sent until you approve it.'], 'TypeScript, React, MCP', 'zephydian.com/zephorget', 'Azyd eating people-search listings, one by one, as each is approved'],
]
const T = `.n{font:46px M,serif}.d{font:27px A,sans-serif}.s{font:23px A,sans-serif}`
const esc = (s) => s.replace(/&/g, '&amp;')
const copy = (x, y, [, , , name, lines, stack, url], ink) => `<text class="n" x="${x}" y="${y}" fill="${ink.text}">${name}</text>` + lines.map((l, i) => `<text class="d" x="${x}" y="${y + 42 + i * 32}" fill="${ink.text}">${esc(l)}</text>`).join('') + `<text class="s" x="${x}" y="${y + 144}" fill="${ink.soft}">${stack}</text><text class="s" x="${x}" y="${y + 176}" fill="${ink.link}">${url}</text>`
// the wall crumbles where the words begin
const loose = (w, h, inWords, ink) => { let s = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!inWords(x, y)) s += cell(x, y, `fill="${ink[0]}"`); return s }
each((ink, calm, f) => {
  PROJECTS.forEach((p, i) => {
    const [id, act, still, , , , , title] = p, flip = i % 2, o = { still: calm ? still : undefined }
    const H = 20, ax = flip ? 25 : 1, a = film(AW, AH, 10, act, ink, { ...o, ox: ax, oy: 1 })
    const inArt = (x, y, X) => x >= X && x < X + AW && y >= 1 && y < 1 + AH
    save(`${id}-wide${f}`, svg(53, H, title, FONTS + T + a.css, loose(53, H, (x, y) => inArt(x, y, ax) || (y > 0 && y < H - 1 && (flip ? x < 25 - (x > 22 && hash(x, y) > .5 ? 25 : 0) : x > 27 + (x < 30 && hash(x, y) > .5 ? 25 : 0))), ink) + a.body + copy(flip ? 8 : 484, 96, p, ink)))
    const b = film(AW, AH, 10, act, ink, { ...o, ox: 0, oy: 1 })
    save(`${id}-phone${f}`, svg(AW, 35, title, FONTS + T + b.css, loose(AW, 35, (x, y) => inArt(x, y, 0) || (y > 18 && y < 34 && !(y === 19 && hash(x, y) > .55)), ink) + b.body + copy(6, 362, p, ink)))
  })
  const say = (x, y, big, lines, step) => lines.map((l, i) => `<text x="${x}" y="${y + i * step}" style="font:${big}px M,serif" fill="${ink.text}">${l}</text>`).join('')
  const hole = (w, h) => (x, y) => y > 0 && y < h - 1 && !((y === 1 || y === h - 2) && hash(x, y, 8) > .6)
  save('hello-wide' + f, svg(53, 9, 'Hello', FONTS, loose(53, 9, hole(53, 9), ink) + say(8, 68, 35, ["I'm Ahmad, a software engineer. Right now I lead a", 'small team building a healthcare app.'], 46)))
  save('hello-phone' + f, svg(27, 14, 'Hello', FONTS, loose(27, 14, hole(27, 14), ink) + say(6, 72, 31, ["I'm Ahmad, a software", 'engineer. Right now I lead a', 'small team building a', 'healthcare app.'], 38)))
  ;[['website', 'Website', 18, '3'], ['linkedin', 'LinkedIn', 17, 'b'], ['email', 'Email', 18, 't']].forEach(([id, label, w, c]) => {
    const edge = (x, y) => x === 1 || x === w - 2 || y === 1 || y === 5, inn = (x, y) => x > 0 && x < w - 1 && y > 0 && y < 6
    let s = loose(w, 7, inn, ink); const g = []
    for (let y = 1; y < 6; y++) for (let x = 1; x < w - 1; x++) if (edge(x, y)) { const k = Math.abs(Math.atan2(y - 3, x - w / 2) / Math.PI / 2 + .5); g.push(cell(x, y, `fill="${ink[c]}"${calm ? '' : ` class="r" style="animation-delay:${(-k * 4).toFixed(2)}s"`}`)) }
    save(id + f, svg(w, 7, label, FONTS + (calm ? '' : '.r{animation:r 4s linear infinite}@keyframes r{0%,to{opacity:1}55%{opacity:.35}}'), s + g.join('') + `<text x="${w * 8}" y="68" text-anchor="middle" style="font:36px M,serif" fill="${ink.text}">${label}</text>`))
  })
})
