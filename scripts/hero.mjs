// The last year on GitHub, which gets up and turns into Azyd. Every square of him is one of the squares in the graph.
import { at, cell, each, hash, save, svg, word } from './wall.mjs'
const W = 53, H = 29, T = 24
// a round breath of fog, brightest in the middle and around the eyes, ragged at the edge
function azyd() {
  const out = []
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const d = Math.hypot(x - 26.5, y - 14) / 14.2 + (hash(x, y, 11) - .5) * .16; if (d > 1) continue
    out.push([x, y, d < .34 ? 'j' : d < .62 ? 'k' : d < .84 ? 'l' : 'm'])
  }
  return out
}
export function hero(days, ink, calm, awake = true) {
  const graph = []; days.forEach((w, x) => w.forEach((l, y) => l && graph.push([x + W - days.length, y + 11, String(l)])))
  if (!graph.length) graph.push([W - 1, 14, '1'])
  const body = azyd(), name = [...word('Ahmad').dots.map(([x, y]) => [x + 12, y + 5, 'e']), ...word('Mastan').dots.map(([x, y]) => [x + 9, y + 16, 'H'])].map(([x, y, c]) => [x, y, c === 'e' ? 'w' : '4'])
  const by = (k) => (a, b) => a[0] + hash(...a.slice(0, 2), k) * 9 - b[0] - hash(...b.slice(0, 2), k) * 9
  const A = [...body].sort(by(1)), n = Math.max(A.length, graph.length), pick = (l, i) => l[Math.floor(i * l.length / n)]
  graph.sort(by(2)); name.sort(by(3))
  let wall = '', css = '', bits = ''
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const d = Math.hypot(x - 26, (y - 14) * 1.3), glow = !calm && d < 25 && hash(x, y, 4) > .72 - (25 - d) * .006
    wall += cell(x, y, `fill="${ink[0]}"`); if (glow) wall += cell(x, y, `class="g" fill="${ink[hash(x, y, 6) > .6 ? 2 : 1]}" style="animation-delay:${(-hash(x, y, 5) * 3).toFixed(1)}s"`)
  }
  const pc = (s) => +(s / T * 100).toFixed(2) + '%'
  for (let i = 0; i < n; i++) {
    const a = pick(A, i), g = pick(graph, i), m = pick(name, i), r = hash(i, 1), q = hash(i, 2), f = (p) => `fill:${ink[p[2]]}`
    if (calm) { bits += cell(a[0], a[1], `fill="${ink[a[2]]}"`); continue }
    const tr = (p) => `transform:translate(${(p[0] - a[0]) * 16}px,${(p[1] - a[1]) * 16}px)`
    const mid = (p, o, b) => { const x = ((p[0] + o[0]) / 2 - a[0]) * 16, y = ((p[1] + o[1]) / 2 - a[1]) * 16; return `transform:translate(${(x + (q - .5) * b).toFixed(0)}px,${(y - 30 - r * b).toFixed(0)}px)` }
    const I = 'animation-timing-function:cubic-bezier(.5,0,.85,.6)', O = 'animation-timing-function:cubic-bezier(.15,.4,.3,1)'
    const hop = (s, p, o, b) => { const d = s + r * .9; return `${pc(d)}{${tr(p)};${f(p)};${I}}${pc(d + .5)}{${mid(p, o, b)};${O}}${pc(d + 1.3)}{${tr(o)};${f(o)}}` }
    css += `@keyframes b${i.toString(36)}{0%{${tr(g)};${f(g)}}${hop(2, g, a, 150)}${hop(11.4, a, m, 110)}${hop(16.6, m, a, 110)}${hop(21.4, a, g, 150)}to{${tr(g)};${f(g)}}}`
    bits += cell(a[0], a[1], `fill="${ink[g[2]]}" style="animation-name:b${i.toString(36)}"`)
  }
  // his face: eyes that open, look about and blink
  const sq = (x, y, w, h) => { let s = ''; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) s += cell(x + i, y + j, ''); return s }
  const lid = (x, y) => `<g class="lid" style="transform-origin:${x * 16 + 32}px ${y * 16 + 32}px">${sq(x, y, 4, 4)}</g>`
  const slit = (x, y) => sq(x, y + 2, 4, 1)
  const eyes = `<g class="look">${awake ? lid(20, 10) + lid(30, 9) : slit(20, 10) + slit(30, 9)}</g>`
  const mouth = `<g class="m1">${sq(25, 19, 4, 1)}</g>` + (calm ? '' : `<g class="m2">${sq(24, 18, 1, 1) + sq(25, 19, 4, 1) + sq(29, 18, 1, 1)}</g>`)
  if (!calm) {
    const kf = (id, steps, extra = '') => { css += `@keyframes ${id}{${steps.map(([s, v]) => `${pc(s)}{${v}}`).join('')}}.${id}{animation:${id} ${T}s ${extra || 'ease-in-out'} infinite}` }
    const o = 'opacity:1', z = 'opacity:0'
    kf('face', [[0, z], [4, z], [4.05, o], [11.3, o], [11.4, z], [18.7, z], [18.75, o], [21.3, o], [21.4, z], [24, z]], 'linear')
    const sh = 'transform:scaleY(.08)', op = 'transform:scaleY(1)', blink = (s) => [[s, op], [s + .1, sh], [s + .22, op]]
    kf('lid', [[0, sh], [4.2, sh], [4.55, op], ...blink(6.1), ...blink(9.2), ...blink(9.55), [11.1, op], [11.3, sh], [18.8, sh], [19.05, op], ...blink(20.2), [21.1, op], [21.3, sh], [24, sh]])
    const p = (x, y) => `transform:translate(${x * 16}px,${y * 16}px)`
    kf('look', [[0, p(0, 0)], [5.1, p(0, 0)], [5.25, p(-1, 0)], [6.5, p(-1, 0)], [6.65, p(2, 0)], [7.9, p(2, 0)], [8.05, p(0, 1)], [8.8, p(0, 1)], [8.95, p(0, 0)], [24, p(0, 0)]])
    kf('m1', [[0, o], [9.4, o], [9.45, z], [11.4, z], [11.45, o], [18.9, o], [18.95, z], [24, z]], 'linear'); kf('m2', [[0, z], [9.4, z], [9.45, o], [11.4, o], [11.45, z], [18.9, z], [18.95, o], [24, o]], 'linear')
    kf('glow', [[0, z], [3.4, z], [4.6, o], [11.2, o], [12.2, 'opacity:.35'], [17.4, 'opacity:.35'], [18.6, o], [21.3, o], [22.4, z], [24, z]])
    css += `.bits rect{animation:${T}s infinite both}.g{animation:g 3s ease-in-out infinite}@keyframes g{0%,to{opacity:.1}50%{opacity:.9}}`
    // the glow shares one fade
    const parts = wall.match(/<rect[^>]*\/>/g); wall = parts.filter((s) => !s.includes('class="g"')).join('') + `<g class="glow">${parts.filter((s) => s.includes('class="g"')).join('')}</g>`
  }
  return svg(W, H, 'My last year on GitHub, square by square, turning into Azyd', css, wall + `<g class="bits">${bits}</g><g class="face" fill="${ink.e}">${eyes}${mouth}</g>`)
}
export async function calendar(login, token) {
  const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify({ query: 'query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionLevel}}}}}}', variables: { l: login } }) })
  const j = await r.json(); if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors ?? j))
  return j.data.user.contributionsCollection.contributionCalendar.weeks.map((w) => w.contributionDays.map((d) => ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'].indexOf(d.contributionLevel)))
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const days = await calendar(process.env.LOGIN ?? 'ahmastan', process.env.GITHUB_TOKEN)
  const awake = days.flat().slice(-5).some(Boolean) // a few quiet days and he nods off
  each((ink, calm, f) => save('hero' + f, hero(days, ink, calm, awake)))
}
