// The wall: everything on the profile is made of GitHub's contribution squares, 16 units apart.
import { readFileSync, writeFileSync } from 'node:fs'
export const at = (f) => new URL('../' + f, import.meta.url)
const font = (f) => readFileSync(new URL(f, import.meta.url)).toString('base64')
export const FONTS = `@font-face{font-family:M;src:url(data:font/woff2;base64,${font('marcellus.woff2')})}@font-face{font-family:A;src:url(data:font/woff2;base64,${font('alegreya-sans.woff2')})}`
export const hash = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s) }

// j to m the fog he shines through, middle to edge, e eyes, f a dark screen, 1-4 contribution levels
const both = { j: '#3d42cf', k: '#2c31a8', l: '#211f78', e: '#ede9fe', r: '#ff6b8b', h: '#5a5cea', f: '#0e0c22' }
export const INK = {
  dark: { ...both, 0: 'rgba(120,140,180,.13)', m: '#1b1a4d', u: '#4a5478', 1: '#25256e', 2: '#383ab0', 3: '#5a5cea', 4: '#a39cff', p: '#dfe6f5', i: '#8290ad', t: '#5fd0c6', y: '#ffc861', b: '#4c8dff', s: '#17203a', w: '#ffffff', text: '#f0f3fa', soft: '#a9b4c8', link: '#a39cff' },
  light: { ...both, 0: 'rgba(80,100,140,.11)', j: '#2a2a9c', k: '#3839b6', l: '#5557d2', m: '#a4a6ef', u: '#6d7894', 1: '#d3d3fa', 2: '#a5a6f3', 3: '#6a6cec', 4: '#3a35c0', p: '#d5dcea', i: '#75829c', t: '#12a294', y: '#e79a10', b: '#2f6fe4', s: '#c9d4ea', w: '#1b1430', text: '#1b1430', soft: '#525d73', link: '#4540cf' },
}
export const cell = (x, y, a) => `<rect x="${x * 16 + 1.5}" y="${y * 16 + 1.5}" width="13" height="13" rx="2.6" ${a}/>`
export const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w * 16} ${h * 16}" width="${w * 16}" height="${h * 16}"><title>${title}</title><style>${css}</style>${body}</svg>`

/** Turns draw(t) => grid into squares that change colour. `still` picks one moment instead. */
export function film(w, h, secs, draw, ink, { still, keep = () => true, ox = 0, oy = 0, fps = 10 } = {}) {
  const n = still === undefined ? Math.round(secs * fps) : 1, seen = new Map(); let css = '', body = ''
  const frames = Array.from({ length: n }, (_, i) => draw(still ?? i / fps))
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const runs = []; frames.forEach((f, i) => { const v = f[y][x]; if (!runs.length || runs.at(-1)[1] !== v) runs.push([i, v]) })
    if (runs.length === 1) { if (runs[0][1] !== '0' || keep(x, y)) body += cell(x + ox, y + oy, `fill="${ink[runs[0][1]]}"`); continue }
    const key = runs.map((r) => r.join('')).join()
    if (!seen.has(key)) { const id = 'k' + seen.size.toString(36); seen.set(key, id); css += `@keyframes ${id}{${runs.map(([i, v]) => `${+(i / n * 100).toFixed(2)}%{fill:${ink[v]}}`).join('')}}.${id}{animation:${id} ${secs}s step-end infinite}` }
    body += cell(x + ox, y + oy, `class="${seen.get(key)}" fill="${ink[runs[0][1]]}"`)
  }
  return { css, body }
}
export const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill('0'))
export const put = (g, x, y, v) => { x = Math.round(x); y = Math.round(y); if (g[y]?.[x] !== undefined) g[y][x] = v }
export const box = (g, x, y, w, h, v) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(g, x + i, y + j, v) }

const MINI = ['...mmmmm...', '.mmlllllmm.', '.mlllllllm.', 'mllkkkkkllm', 'mlkkkjkkklm', 'mlkkjjjkklm', 'mlkkkjkkklm', 'mllkkkkkllm', '.mlllllllm.', '.mmlllllmm.', '...mmmmm...']
/** Small Azyd, 11 by 11. mood: open, shut, happy, squint. mouth: bar, wide, grin. */
export function mini(g, x, y, { look = 0, dip = 0, mood = 'open', mouth = 'bar' } = {}) {
  MINI.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, x + i, y + j, c)))
  for (const ex of [3, 7]) {
    const X = x + ex + look, Y = y + (ex === 3 ? 4 : 3) + dip
    if (mood === 'open') box(g, X, Y, 2, 2, 'e'); else if (mood === 'shut') box(g, X, Y + 1, 2, 1, 'e')
    else if (mood === 'happy') { put(g, X, Y, 'e'); put(g, X + 1, Y, 'e') } else { put(g, X + (ex === 3 ? 0 : 1), Y, 'e'); put(g, X + (ex === 3 ? 1 : 0), Y + 1, 'e') }
  }
  const mx = x + 5 + look, my = y + 8
  if (mouth === 'wide') box(g, mx, my - 1, 3, 2, 'e'); else box(g, mx, my, 3, 1, 'e')
  if (mouth === 'grin') { put(g, mx - 1, my - 1, 'e'); put(g, mx + 3, my - 1, 'e') }
}
// a 5 by 8 alphabet, one byte a column, lowest bit on top
const G = {}; const add = (chars, hex) => [...chars].forEach((c, i) => { G[c] = hex.split(' ')[i].match(/../g).map((b) => parseInt(b, 16)) })
add('0123456789', '3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E')
add('ABCDEFGHIJKLMNOPQRSTUVWXYZ', '7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43')
add('abcdefghijklmnopqrstuvwxyz', '2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44')
add('.-!+', '0000606000 0808080808 00005F0000 08083E0808')
export function word(s) { // -> { w, dots: [x, y][] }
  const dots = []; let w = 0
  for (const c of s) { if (c === ' ') { w += 3; continue } const cols = [...(G[c] ?? G['-'])]; while (!cols[0]) cols.shift(); while (!cols.at(-1)) cols.pop(); cols.forEach((b, i) => { for (let y = 0; y < 8; y++) if (b >> y & 1) dots.push([w + i, y]) }); w += cols.length + 1 }
  return { w: w - 1, dots }
}
export const save = (f, s) => writeFileSync(at('wall/' + f + '.svg'), s)
/** Every picture comes in dark and light, moving and still. */
export const each = (fn) => { for (const theme of ['dark', 'light']) for (const calm of [false, true]) fn(INK[theme], calm, `-${theme}${calm ? '-calm' : ''}`) }
