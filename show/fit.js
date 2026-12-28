// Reads a job post in the browser and finds the public code that answers it. Nothing is sent anywhere.
import { SKILLS, LEARNING, GAPS } from './skills.js'
export const HOME = 'https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html'
const FILMS = ['kusi', 'vela', 'night', 'urithi', 'silence', 'hollow', 'claims']
const count = (text, s) => (text.match(new RegExp(s.rx, 'g' + (s.cased ? 'm' : 'im'))) || []).length

export function read(text) {
  text = text.slice(0, 60000).replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, ' ')
  const take = list => list.map(s => ({ ...s, n: count(text, s) })).filter(s => s.n).sort((a, b) => b.n - a.n)
  return { have: take(SKILLS), learning: take(LEARNING), gaps: take(GAPS) }
}
const byId = (list, ids) => ids.map(i => list.find(s => s.id === i)).filter(Boolean).map(s => ({ ...s, n: 1 }))
// Films in order of how much of the post they answer. The first proof of a skill counts most.
export function rank(have) {
  const score = FILMS.map((id, i) => ({ i, id, v: 0 }))
  for (const s of have) s.proof.forEach((p, k) => { const f = score.find(f => f.id === p.at); if (f) f.v += (1 + Math.min(s.n - 1, 3) * .25) * (k ? .7 : 1) * (p.url ? 1 : .6) })
  return score.filter(f => f.v > 0).sort((a, b) => b.v - a.v).slice(0, 5)
}
export const clean = s => s.replace(/[^\p{L}\p{N} .&'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 32)
// Only letters, digits and hyphens, so the link survives being pasted anywhere
export function link(name, r) {
  const who = clean(name).normalize('NFKD').replace(/&/g, ' and ').replace(/[^A-Za-z0-9 -]/g, '').trim().replace(/[ -]+/g, '-')
  return HOME + '#for-' + (who || 'you') + '--' + [...r.have, ...r.learning, ...r.gaps].slice(0, 30).map(s => s.id).join('-')
}
export function fromLink(hash) {
  const m = /^#for-([A-Za-z0-9-]{1,40}?)--([a-z0-9-]{1,400})$/.exec(hash); if (!m) return null
  const ids = [...new Set(m[2].split('-'))], r = { have: byId(SKILLS, ids), learning: byId(LEARNING, ids), gaps: byId(GAPS, ids) }
  return r.have.length ? { name: m[1] === 'you' ? '' : m[1].replace(/-/g, ' '), r } : null
}
export const EXAMPLE = `Software Engineering Intern, Summer 2027

You will build features for our payments platform with TypeScript, React and Node.js, write SQL against PostgreSQL, and ship through CI/CD with Docker and automated testing. You care about security and clean APIs. Python is a plus, and so is experience with LLMs. We run on AWS and Kubernetes.`
