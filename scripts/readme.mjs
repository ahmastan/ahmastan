// Writes the pictures into the README. A new number on each address makes GitHub fetch the new picture.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { at } from './wall.mjs'
const RAW = process.env.RAW ?? 'https://raw.githubusercontent.com/ahmastan/ahmastan/main/wall/'
const src = (f) => `${RAW}${f}.svg?v=${createHash('sha1').update(readFileSync(at(`wall/${f}.svg`))).digest('hex').slice(0, 8)}`
function pic(id, alt, href, { phone = true, width = '100%' } = {}) {
  let s = ''; const still = '(prefers-reduced-motion: reduce)', small = '(max-width: 600px)', light = '(prefers-color-scheme: light)'
  for (const [m, c] of [[still, '-calm'], ['', '']]) for (const [p, k] of phone ? [[small, '-phone'], ['', '-wide']] : [['', '']]) for (const [l, t] of [[light, '-light'], ['', '-dark']]) {
    const q = [m, p, l].filter(Boolean).join(' and '); if (q) s += `<source media="${q}" srcset="${src(id + k + t + c)}">`
  }
  return `<a href="${href}"><picture>${s}<img src="${src(id + (phone ? '-wide' : '') + '-dark')}" width="${width}" align="top" alt="${alt}"></picture></a>`
}
const wall = [
  pic('hero', 'Ahmad Mastan. My last year of GitHub contributions, whose squares fly up and build Azyd, a glowing face with two square eyes, and then my name.', 'https://www.ahmastan.me', { phone: false }),
  pic('hello', "I'm Ahmad, a software engineer. Right now I lead a small team building a healthcare app.", 'https://www.ahmastan.me'),
  pic('healveda', 'Healveda Care. Software Engineer Intern and Team Lead, August 2026 to now. Leading 5 developers building a healthcare app in React Native.', 'https://www.ahmastan.me'),
  pic('idx', 'IDX Exchange. Software Engineer Intern, September to December 2026. Built a property search over 10,000+ real listings and cut its filter query times by 60%.', 'https://www.ahmastan.me'),
  pic('rubriqly', 'Rubriqly. Rubric-based essay feedback that costs less than a twentieth of a cent a check. TypeScript, React, PostgreSQL.', 'https://rubriqly.com/'),
  pic('zephdeck', 'Zephdeck. A Mac app that keeps utilities, notes and games in a corner of your screen. Swift, SwiftUI.', 'https://zephydian.com/zephdeck'),
  pic('zephorget', 'Zephorget. Gets your own Claude to take you off people-search sites. Nothing is sent until you approve it. TypeScript, React, MCP.', 'https://zephydian.com/zephorget'),
  pic('school', 'Education. University of Illinois Chicago, B.S. in Computer Science, GPA 3.8, expected May 2029. College of DuPage, A.S., GPA 3.9, May 2026.', 'https://www.ahmastan.me'),
  pic('tools', 'Tools. TypeScript, Python, Java, C++, Swift, Rust, SQL, Node.js, Express, FastAPI, Prisma, PostgreSQL, MySQL, React, React Native, Expo, Next.js, SwiftUI, PyTorch, TensorFlow, NumPy, Pandas, AWS, Docker, GitHub Actions, Vercel, Claude Code, Codex, Jest, React Testing Library, Supertest. Certificates: Python Language Proficiency, Security Fundamentals, Cloud Essentials, Claude Code in Action.', 'https://www.ahmastan.me'),
  pic('website', 'Website', 'https://www.ahmastan.me', { phone: false, width: '33.9%' }), pic('linkedin', 'LinkedIn', 'https://linkedin.com/in/ahmastan', { phone: false, width: '32%' }), pic('email', 'Email', 'mailto:contact@ahmastan.me', { phone: false, width: '33.9%' }),
].join('')
writeFileSync(at('README.md'), `<p>${wall}</p>

<details>
<summary>The same thing as plain text</summary>

**Healveda Care**, Software Engineer Intern and Team Lead, August 2026 to now. Building a healthcare app in React Native, and leading the 5 developers working on it.

**IDX Exchange**, Software Engineer Intern, September to December 2026. Built a property search over 10,000+ real listings, and cut its filter query times by 60%.

**University of Illinois Chicago**, B.S. in Computer Science, expected May 2029. GPA 3.8.<br>
**College of DuPage**, A.S., May 2026. GPA 3.9.

| | |
| --- | --- |
| Languages | TypeScript, Python, Java, C++, Swift, Rust, SQL |
| Backend | Node.js, Express, FastAPI, Prisma, PostgreSQL, MySQL |
| Frontend | React, React Native, Expo, Next.js, SwiftUI |
| Machine learning | PyTorch, TensorFlow, NumPy, Pandas |
| Cloud and tooling | AWS, Docker, GitHub Actions, Vercel, Claude Code, Codex |
| Testing | Jest, React Testing Library, Supertest |

Certificates: Python Language Proficiency, Security Fundamentals, Cloud Essentials, Claude Code in Action.

Code: [Rubriqly](https://github.com/ahmastan/rubriqly), [Zephdeck](https://github.com/zephydian/zephdeck), [Zephorget](https://github.com/zephydian/zephorget)

</details>
`)
