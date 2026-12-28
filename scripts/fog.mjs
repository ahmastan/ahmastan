// The morning window, with the names people have written on it.
import { readFileSync, writeFileSync } from 'node:fs'
import { widthOf, write } from './hand.mjs'
const at = (f) => new URL('../' + f, import.meta.url)
// Where there is room on the glass, around the name already there: x, y, widest, size, lean. The newest name takes the first place.
const PLACES = {
  w: { w: 1600, h: 800, spots: [[205, 640, 620, 88, -3], [840, 200, 400, 62, 3], [560, 118, 300, 50, -2], [50, 480, 240, 46, 4], [845, 610, 330, 54, -4], [70, 116, 240, 44, 3], [400, 738, 240, 42, 2], [880, 300, 330, 48, -2], [45, 330, 210, 40, -5], [60, 728, 280, 42, 2], [1000, 118, 260, 42, -2]] },
  t: { w: 900, h: 1000, spots: [[110, 655, 440, 78, -3], [110, 150, 300, 54, 3], [420, 125, 270, 48, -2], [115, 765, 240, 48, 3], [400, 445, 260, 44, 3], [110, 848, 200, 40, -2], [90, 265, 140, 34, -4], [100, 480, 200, 38, 2]] },
}
const esc = (s) => s.replace(/[^\w-]/g, '')
export function fog(kind, names) {
  const { w, h, spots } = PLACES[kind], back = readFileSync(at(`ride/morning-${kind}.webp`)).toString('base64')
  let body = '', css = ''
  names.slice(0, spots.length).forEach((raw, i) => {
    const name = esc(raw), [x, y, max, big, lean] = spots[i], size = Math.min(big, max / Math.max(.5, widthOf(name))), strokes = write(name, x, y, size), total = strokes.reduce((a, s) => a + s.len, 0)
    const pen = Math.max(2.2, size * .085), faded = (1 - i / (spots.length + 3)).toFixed(2), all = strokes.map((s) => s.d).join('')
    let inner
    if (i === 0) { // written again and again, one stroke after another
      let gone = 0
      const parts = strokes.map((s, k) => {
        const from = 4 + gone / total * 26, to = 4 + (gone + s.len) / total * 26; gone += s.len
        const L = Math.ceil(s.len * 1.15) + 2
        css += `@keyframes s${k}{0%{stroke-dashoffset:${L};opacity:0}${from.toFixed(2)}%{stroke-dashoffset:${L};opacity:0}${(from + .01).toFixed(2)}%{stroke-dashoffset:${L};opacity:1}${to.toFixed(2)}%,94%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}.s${k}{stroke-dasharray:${L} 9999;animation:s${k} 14s linear infinite}`
        return `<path class="s${k}" d="${s.d}"/>`
      }).join('')
      inner = `<g class="lip" transform="translate(1.5 2)">${parts}</g><g class="ink">${parts}</g>`
    } else inner = `<path class="lip" transform="translate(1.5 2)" d="${all}"/><path class="ink" d="${all}"/>`
    // where a finger lifted, the water gathers and runs
    const last = strokes.at(-1).d.match(/([\d.-]+) ([\d.-]+)$/), dx = +last[1], dy = +last[2]
    if (i < 5) inner += `<path class="run${i ? '' : ' first'}" style="animation-delay:${i * 1.7}s" d="M${dx} ${dy}q2 ${size * .4} -1 ${size * (.7 + (i % 3) * .25)}"/>`
    body += `<g transform="rotate(${lean} ${x} ${y})" stroke-width="${pen.toFixed(1)}" opacity="${faded}">${inner}</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>Morning at the train window. Names are written in the fog on the glass.</title><style>path{fill:none;stroke-linecap:round;stroke-linejoin:round}.ink{stroke:#3f5f8c;opacity:.62}.lip{stroke:#fff;opacity:.5}.run{stroke:#31507c;stroke-opacity:.4;stroke-width:3;stroke-dasharray:200;animation:run 9s ease-in infinite}@keyframes run{0%,35%{stroke-dashoffset:200}80%,100%{stroke-dashoffset:0}}.first{animation:first 14s ease-in infinite}@keyframes first{0%,32%{stroke-dashoffset:200;opacity:1}60%,94%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important;stroke-dasharray:none!important}}</style><image href="data:image/webp;base64,${back}" width="${w}" height="${h}"/>${body}</svg>`
}
/** The same picture held still: a browser does not tell a picture that its reader wants less motion. */
export const calm = (svg) => svg.replace('@media(prefers-reduced-motion:reduce)', '@media all')
export function draw() {
  const { names } = JSON.parse(readFileSync(at('guests.json'), 'utf8'))
  for (const k of ['w', 't']) { const s = fog(k, names); writeFileSync(at(`ride/fog-${k}.svg`), s); writeFileSync(at(`ride/fog-${k}-calm.svg`), calm(s)) }
}
if (import.meta.url === `file://${process.argv[1]}`) draw()
