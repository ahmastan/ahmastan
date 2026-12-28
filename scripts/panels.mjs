// The parts that only change when I change them: the hello, the work, the projects, school, the tools and the links.
import { FONTS, box, cell, each, film, grid, hash, mini, put, save, svg, word } from './wall.mjs'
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
// Healveda Care: five people, five pieces, one app
const PIECES = [[3, 3, 7, 2, 'b'], [3, 6, 3, 3, 't'], [7, 6, 3, 3, 'y'], [3, 10, 7, 1, '3'], [3, 12, 7, 2, '4']]
const HEART = ['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..']
function care(t) {
  const g = grid(AW, AH), on = t > 6 && t < 9.4; box(g, 1, 0, 11, 17, 'u'); box(g, 2, 1, 9, 15, 'f'); box(g, 5, 0, 3, 1, 'i')
  let busy = false
  if (!on) PIECES.forEach(([x, y, w, h, c], i) => {
    if (t >= 9.4) return
    const d = ease((t - .5 - i * .95) / .8); if (d > 0 && d < 1) busy = true
    if (d < 1) box(g, 14 + i * 2 + (x + 1 - 14 - i * 2) * d, 1 + (y - 1) * d - Math.sin(d * Math.PI) * 1.5, 1 + d, 1 + d, c); else box(g, x, y, w, h, c)
  })
  else {
    const beat = (t * 1.25) % 1 < .3; HEART.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, 4 + i, 3 + j - (beat ? 1 : 0), 'r')))
    for (let i = 0; i < 9; i++) { const q = ((Math.floor(t * 12) - i) % 9 + 9) % 9; if (q < 7) put(g, 2 + i, 12 - ({ 3: 1, 4: 3, 5: -2 }[i] ?? 0), 't') }
  }
  mini(g, 15, 5, on ? { mood: (t * 1.25) % 4 < .4 ? 'shut' : 'happy', mouth: 'grin' } : { look: busy ? -1 : 0, mood: t > 5.5 && t < 5.7 ? 'shut' : 'open' })
  return g
}
// IDX Exchange: a street of listings, and only the ones that fit stay lit
const HOUSE = ['..h..', '.hhh.', 'hhhhh', 'hdhwh', 'hdhhh'], FIT = [[1, 4, 6], [0, 5], [2, 3, 7]]
function homes(t) {
  const g = grid(AW, AH), turn = Math.min(2, Math.floor(t / 3.2)), k = t - turn * 3.2, scan = (k - .5) / 1.1 * 27, fits = FIT[turn]
  box(g, 1, 0, 25, 3, 'u'); box(g, 2, 1, 23, 1, 'f'); const typed = Math.min([8, 12, 6][turn], Math.floor(k * 20)); box(g, 3, 1, typed, 1, ['t', 'y', 'b'][turn]); if (Math.floor(t * 3) % 2) put(g, 3 + typed, 1, 'e')
  for (let i = 0; i < 8; i++) {
    const x = 1 + (i % 4) * 7 - (i % 4 > 1 ? 1 : 0), y = i < 4 ? 5 : 12, lit = scan > x + 2 && k < 3 && fits.includes(i), out = scan > x + 2 && k < 3 && !lit
    HOUSE.forEach((r, j) => [...r].forEach((c, q) => c !== '.' && put(g, x + q, y + j, out ? '1' : c === 'h' ? (lit ? ['t', 'y', 'b'][turn] : '3') : c === 'd' ? 'f' : 'e')))
  }
  if (scan > 0 && scan < 27) for (let y = 4; y < 17; y++) put(g, scan, y, 'e')
  return g
}
// School: the cap goes on, up, and back on
const CAP = ['....bbb....', '..bbbbbbb..', 'bbbbbbbbbbb', '..bbbbbbb.y', '...bbbbb..y']
function school(t) {
  const g = grid(AW, AH), u = t < .8 ? 1 - ease(t / .8) : t > 3 && t < 5 ? Math.sin((t - 3) / 2 * Math.PI) : t > 6.4 && t < 8.4 ? Math.sin((t - 6.4) / 2 * Math.PI) : t > 9.5 ? ease((t - 9.5) / .5) : 0, up = u > .15
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 1, 7) * 27), y = (hash(i, 2, 7) * 17 + t * (i % 3 + 1) * 1.7) % 17; if (t > 3.6 && t < 9.4 && (x < 7 || x > 19)) put(g, x, y, ['t', 'y', 'b', '4'][i % 4]) }
  mini(g, 8, 6, up ? { mood: 'open', mouth: 'wide' } : { mood: t % 3 > 1.6 ? 'happy' : 'open', mouth: 'grin' })
  const y = Math.round(3 - u * 9); CAP.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, 8 + i, y + j, c)))
  return g
}
const WORK = [
  ['healveda', care, 7.4, [['n', 'Healveda Care', 0], ['d', 'Intern and team lead. I lead', 42], ['d', '5 developers building a', 74], ['d', 'healthcare app in React Native.', 106], ['s', 'August 2026 to now', 144]], 'Five pieces flying into a phone and becoming a health app with a beating heart'],
  ['idx', homes, 2.4, [['n', 'IDX Exchange', 0], ['d', 'Software engineer intern. Built', 42], ['d', 'a search over 10,000+ homes', 74], ['d', 'and cut query times by 60%.', 106], ['s', 'September to December 2026', 144]], 'A search running over a street of houses, lighting up the ones that match'],
]
const SCHOOL = ['school', school, 1.7, [['n', 'Education', -14], ['d', 'University of Illinois Chicago', 26], ['s', 'B.S. in Computer Science, GPA 3.8', 55], ['s', 'Expected May 2029', 82], ['d', 'College of DuPage', 124], ['s', 'A.S., GPA 3.9', 153], ['s', 'Finished May 2026', 180]], 'Azyd throwing his graduation cap in the air and catching it']
const TOOLS = [['Languages', 'TypeScript, Python, Java, C++, Swift, Rust, SQL'], ['Backend', 'Node.js, Express, FastAPI, Prisma, PostgreSQL, MySQL'], ['Frontend', 'React, React Native, Expo, Next.js, SwiftUI'], ['Machine learning', 'PyTorch, TensorFlow, NumPy, Pandas'], ['Cloud and tools', 'AWS, Docker, GitHub Actions, Vercel, Claude Code, Codex'], ['Testing', 'Jest, React Testing Library, Supertest'], ['Certificates', 'Python Language Proficiency, Security Fundamentals, Cloud Essentials, Claude Code in Action']]
const RUN = ['TypeScript', 'Python', 'React', 'Swift', 'Node.js', 'PostgreSQL', 'Java', 'C++', 'Rust', 'PyTorch', 'AWS', 'Docker']
const wrap = (s, n) => s.split(', ').reduce((l, w, i, a) => { w += i < a.length - 1 ? ',' : ''; if (l.at(-1) && (l.at(-1) + ' ' + w).length > n) l.push(w); else l[l.length - 1] += (l.at(-1) ? ' ' : '') + w; return l }, [''])
/** His favourite food: the names of the tools run along the wall into his mouth. */
function tools(ink, calm, phone) {
  const W = phone ? 27 : 53, mx = phone ? 9 : 13, mw = W - mx, name = phone ? 14 : 15; let x = 0, dots = ''
  RUN.forEach((n, i) => { const w = word(n); dots += w.dots.filter(([a]) => !calm || x + a < mw).map(([a, b]) => cell(a + x + mx, b + 5, `fill="${ink[['4', 't', 'b', 'y'][i % 4]]}"`)).join(''); x += w.w + 6 })
  const one = dots; if (!calm) dots += `<g transform="translate(${x * 16})">${one}</g>`
  let text = `<text class="n" x="8" y="${name * 16 + 48}" fill="${ink.text}">Tools</text>`, y = name * 16 + 92
  for (const [k, v] of TOOLS) {
    text += `<text class="s" x="8" y="${y}" fill="${ink.link}">${k}</text>`; if (phone) y += 30
    for (const l of wrap(v, phone ? 34 : 56)) { text += `<text class="${phone ? 'd' : 'm'}" x="${phone ? 8 : 190}" y="${y}" fill="${ink.text}">${l}</text>`; y += phone ? 31 : 34 }
    if (phone) y += 12
  }
  const H = Math.ceil(y / 16) + 1, eat = (t) => { const g = grid(14, 12); mini(g, 1, 0, { look: 0, mood: t > 2.4 && t < 2.6 ? 'shut' : t > 1.2 && t < 2 ? 'happy' : 'open', mouth: Math.floor(t * 4) % 2 ? 'wide' : 'bar' }); return g }
  const a = film(14, 12, 4, eat, { ...ink, 0: 'none' }, { still: calm ? .3 : undefined, oy: 2 })
  const css = FONTS + T + '.m{font:25px A,sans-serif}' + a.css + (calm ? '' : `.run{animation:run ${(x * .09).toFixed(1)}s steps(${x}) infinite}@keyframes run{to{transform:translateX(-${x * 16}px)}}`)
  const wall = loose(W, H, (i, j) => j >= name && j < H - 1 && !(j === name && hash(i, j) > .55 && i > 9), ink)
  return svg(W, H, 'The names of my tools running along the wall into Azyd, who eats them', css, `${wall}<clipPath id="c"><rect x="${(phone ? 9 : 10) * 16}" width="${(W - (phone ? 9 : 10)) * 16}" height="256"/></clipPath><g clip-path="url(#c)"><g class="${calm ? '' : 'run'}">${dots}</g></g>${a.body}${text}`)
}
const PROJECTS = [
  ['rubriqly', essay, 7.5, 'Rubriqly', ['Rubric-based essay feedback', 'that costs less than a', 'twentieth of a cent a check.'], 'TypeScript, React, PostgreSQL', 'rubriqly.com', 'Azyd reading an essay and marking each line'],
  ['zephdeck', deck, 3, 'Zephdeck', ['A Mac app that keeps utilities,', 'notes and games in a corner', 'of your screen.'], 'Swift, SwiftUI', 'zephydian.com/zephdeck', 'Azyd dropping out of the corner of a Mac screen, then a note, then a game'],
  ['zephorget', forget, 1.4, 'Zephorget', ['Gets your own Claude to take you', 'off people-search sites. Nothing', 'is sent until you approve it.'], 'TypeScript, React, MCP', 'zephydian.com/zephorget', 'Azyd eating people-search listings, one by one, as each is approved'],
]
const T = `.n{font:46px M,serif}.d{font:27px A,sans-serif}.s{font:23px A,sans-serif}`
const esc = (s) => s.replace(/&/g, '&amp;')
const rows = ([id, act, still, name, lines, stack, url, title]) => [id, act, still, [['n', name, 0], ...lines.map((l, i) => ['d', l, 42 + i * 32]), ['s', stack, 144], ['u', url, 176]], title]
const PANELS = [...WORK, ...PROJECTS.map(rows), SCHOOL]
const copy = (x, y, l, ink) => l.map(([c, s, dy]) => `<text class="${c === 'u' ? 's' : c}" x="${x}" y="${y + dy}" fill="${ink[c === 'u' ? 'link' : c === 's' ? 'soft' : 'text']}">${esc(s)}</text>`).join('')
// the wall crumbles where the words begin
const loose = (w, h, inWords, ink) => { let s = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!inWords(x, y)) s += cell(x, y, `fill="${ink[0]}"`); return s }
each((ink, calm, f) => {
  PANELS.forEach((p, i) => {
    const [id, act, still, lines, title] = p, flip = i % 2, o = { still: calm ? still : undefined }
    const H = 20, ax = flip ? 25 : 1, a = film(AW, AH, 10, act, ink, { ...o, ox: ax, oy: 1 })
    const inArt = (x, y, X) => x >= X && x < X + AW && y >= 1 && y < 1 + AH
    save(`${id}-wide${f}`, svg(53, H, title, FONTS + T + a.css, loose(53, H, (x, y) => inArt(x, y, ax) || (y > 0 && y < H - 1 && (flip ? x < 25 - (x > 22 && hash(x, y) > .5 ? 25 : 0) : x > 27 + (x < 30 && hash(x, y) > .5 ? 25 : 0))), ink) + a.body + copy(flip ? 8 : 484, 96, lines, ink)))
    const b = film(AW, AH, 10, act, ink, { ...o, ox: 0, oy: 1 })
    save(`${id}-phone${f}`, svg(AW, 35, title, FONTS + T + b.css, loose(AW, 35, (x, y) => inArt(x, y, 0) || (y > 18 && y < 34 && !(y === 19 && hash(x, y) > .55)), ink) + b.body + copy(6, 362, lines, ink)))
  })
  save('tools-wide' + f, tools(ink, calm, false)); save('tools-phone' + f, tools(ink, calm, true))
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
