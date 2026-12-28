// The city outside: the last year on GitHub, a building for every week. Quiet weeks are the lake.
import { readFileSync, writeFileSync } from 'node:fs'
import { calm } from './fog.mjs'
const at = (f) => new URL('../' + f, import.meta.url)
const font = (f) => readFileSync(new URL(f, import.meta.url)).toString('base64')
const rnd = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
/** weeks: up to 53 lists of daily counts, oldest first. */
export function city(kind, weeks) {
  const wide = kind === 'w', W = wide ? 1600 : 900, H = wide ? 620 : 760, land = wide ? 430 : 560, n = weeks.length, step = W / n, r = rnd(7)
  const sums = weeks.map((d) => d.reduce((a, b) => a + b, 0)), top = Math.max(1, ...sums), tall = wide ? 330 : 330, peak = sums.indexOf(top)
  let body = '', lit = '', shine = ''
  sums.forEach((s, i) => {
    if (!s) return
    const h = 26 + Math.sqrt(s / top) * (tall - 26) * (.88 + .12 * r()), x = i * step, w = Math.max(step * (.78 + r() * .34), 9), y = land - h, active = weeks[i].filter(Boolean).length / 7
    const cap = i % 4 === 1 ? 14 : 0
    body += `<path d="M${x.toFixed(1)} ${land}V${(y + cap).toFixed(1)}${cap ? `L${(x + w / 2).toFixed(1)} ${y.toFixed(1)}L${(x + w).toFixed(1)} ${(y + cap).toFixed(1)}` : `H${(x + w).toFixed(1)}`}V${land}Z"/>`
    if (i === peak) for (const q of [.3, .7]) body += `<path d="M${(x + w * q).toFixed(1)} ${y.toFixed(1)}v-${q < .5 ? 58 : 46}" stroke="#23365f" stroke-width="3"/><circle class="red" fill="#ff5b57" cx="${(x + w * q).toFixed(1)}" cy="${(y - (q < .5 ? 58 : 46)).toFixed(1)}" r="2.6"/>`
    const cols = Math.max(2, Math.floor(w / 7.5)), gap = w / cols
    for (let yy = y + cap + 10; yy < land - 8; yy += 11) for (let c = 0; c < cols; c++) if (r() < active * .62) {
      const warm = r(), tw = r() < .07 ? ` class="tw" style="animation-delay:${(-r() * 9).toFixed(1)}s"` : ''
      lit += `<rect${tw} x="${(x + c * gap + gap * .24).toFixed(1)}" y="${yy.toFixed(1)}" width="${(gap * .5).toFixed(1)}" height="5" fill="${warm < .55 ? '#ffd48a' : warm < .85 ? '#bcd6ff' : '#fff3d6'}" opacity="${(.5 + r() * .5).toFixed(2)}"/>`
    }
    for (let k = 0; k < 5; k++) shine += `<rect class="wv" style="animation-delay:${(-r() * 6).toFixed(1)}s" x="${(x + r() * w * .5).toFixed(1)}" y="${(land + 8 + k * 15 + r() * 8).toFixed(1)}" width="${(w * (.4 + r() * .7)).toFixed(1)}" height="2.4" rx="1" fill="${r() < .6 ? '#ffc879' : '#9fc4ff'}" opacity="${((.5 - k * .085) * Math.min(1, h / 160)).toFixed(2)}"/>`
  })
  let stars = ''; for (let i = 0; i < 90; i++) stars += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * land * .7).toFixed(0)}" r="${(.5 + r() * 1.1).toFixed(1)}" opacity="${(.15 + r() * .5).toFixed(2)}"/>`
  let ripple = ''; for (let i = 0; i < 46; i++) ripple += `<rect class="wv" style="animation-delay:${(-r() * 6).toFixed(1)}s" x="${(r() * W).toFixed(0)}" y="${(land + 6 + r() ** 1.4 * (H - land - 20)).toFixed(0)}" width="${(20 + r() * 90).toFixed(0)}" height="1.6" fill="#c9d9ff" opacity="${(.06 + r() * .16).toFixed(2)}"/>`
  // the line comes down from the last stop, turns, and runs along the shore out of the picture
  const lx = wide ? 792 : 862, turn = land + (wide ? 34 : 34), line = wide ? `M${lx} -10V${turn - 70}l70 70H${W + 240}` : `M${lx} -10V${turn - 60}l-60 60H-240`
  const px = wide ? 92 : 60, py = wide ? 250 : 170
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><title>A city across a lake just before morning. Every building is a week of the last year on GitHub.</title><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#050919"/><stop offset=".45" stop-color="#101a46"/><stop offset=".8" stop-color="#3c3a78"/><stop offset="1" stop-color="#a5698a"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#4a3f74"/><stop offset=".3" stop-color="#1b2350"/><stop offset="1" stop-color="#0b1430"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#16244c"/><stop offset="1" stop-color="#0a122c"/></linearGradient><filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter></defs><style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font('marcellus.woff2')})}@font-face{font-family:A;src:url(data:font/woff2;base64,${font('alegreya-sans.woff2')})}.tw{animation:tw 9s steps(1) infinite}@keyframes tw{0%,60%{opacity:.9}61%,100%{opacity:.08}}.wv{animation:wv 6s ease-in-out infinite}@keyframes wv{50%{transform:translateX(9px);opacity:.05}}.red{animation:tw 3s steps(1) infinite}.tr{stroke-dasharray:190 9999;animation:tr 9s linear infinite}@keyframes tr{from{stroke-dashoffset:200}to{stroke-dashoffset:-${wide ? 1560 : 1760}}}@media(prefers-reduced-motion:reduce){*{animation:none!important}.tr{display:none}}</style><rect width="${W}" height="${land + 1}" fill="url(#s)"/><g fill="#fff">${stars}</g><rect y="${land}" width="${W}" height="${H - land}" fill="url(#w)"/><g fill="url(#b)">${body}</g>${lit}${ripple}${shine}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${line}" stroke="#4c8dff" stroke-width="12" opacity=".55" filter="url(#g)"/><path d="${line}" stroke="#6aa8ff" stroke-width="${wide ? 5 : 6}"/><path class="tr" d="${line}" stroke="#ffd995" stroke-width="16" opacity=".6" filter="url(#g)"/><path class="tr" d="${line}" stroke="#fff6df" stroke-width="${wide ? 9 : 11}"/></g><text x="${px}" y="${py}" font-family="M" font-size="${wide ? 76 : 80}" fill="#f2f6fd">Almost morning</text><text font-family="A" font-size="${wide ? 35 : 42}" fill="#d5e0f5"><tspan x="${px}" y="${py + (wide ? 58 : 66)}">This skyline is my last year on GitHub.</tspan><tspan x="${px}" y="${py + (wide ? 102 : 118)}">A building for every week.</tspan></text></svg>`
}
export async function weeks(login, token) {
  const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify({ query: 'query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}', variables: { l: login } }) })
  const j = await r.json(); if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors ?? j))
  return j.data.user.contributionsCollection.contributionCalendar.weeks.map((w) => w.contributionDays.map((d) => d.contributionCount))
}
export async function draw(login, token) { const w = await weeks(login, token); for (const k of ['w', 't']) { const s = city(k, w); writeFileSync(at(`ride/city-${k}.svg`), s); writeFileSync(at(`ride/city-${k}-calm.svg`), calm(s)) } }
if (import.meta.url === `file://${process.argv[1]}`) await draw(process.env.LOGIN ?? 'ahmastan', process.env.GITHUB_TOKEN)
