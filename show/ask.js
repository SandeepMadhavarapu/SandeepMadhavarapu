// Search over lines from my own repositories. No model writes the answer: every result is a quote with a link to its source.
const stop = new Set('a an the i did do does how what who why which for of on about my your and in his is that this to from with has are he me use used it show sandeep work works working projects project tell can where have at was uses handle prevent you when if'.split(' '))
const same = { leakage: 'quarantined', leak: 'quarantined', cheat: 'quarantined', cheating: 'quarantined', mask: 'masks', redaction: 'masked', privacy: 'identifiers', private: 'identifiers', masks: 'masked', scores: 'poisson', simulate: 'poisson', failures: 'limitations', failure: 'limitations', limits: 'limitations', backend: 'server', python: 'py', typescript: 'ts', missing: 'unable', functions: 'def', function: 'def' }
const kinds = new Set(['commit', 'commits', 'recent', 'history', 'latest', 'code', 'implementation'])
const words = s => s.toLowerCase().replaceAll('_', ' ').match(/[a-z0-9]+/g)?.filter(w => w.length > 1 && !stop.has(w)) || []
export const called = { 'ClaimGuard-Hackathon': 'ClaimGuard', urithi: 'Urithi', 'angstrom-lab': 'Angstrom Lab', AAC: 'AAC Lab', 'worldcup-oracle': 'WorldCup Oracle' }

export function library(rows) {
  const names = [...new Set(rows.map(r => r[0]))], df = new Map, freq = new Map(names.map(n => [n, new Map])), size = new Map(names.map(n => [n, 0])), vocab = new Set
  const docs = rows.map(row => {
    const tf = new Map, list = words(row[1] + ' ' + row[2]), f = freq.get(row[0])
    for (const w of list) { vocab.add(w); f.set(w, (f.get(w) || 0) + 1); tf.set(w, (tf.get(w) || 0) + 1) }
    size.set(row[0], size.get(row[0]) + list.length); for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1)
    return { row, tf, len: list.length }
  })
  const short = n => n.toLowerCase().split('-')[n === 'worldcup-oracle' ? 1 : 0]
  return { size: rows.length, projects: names.length, find(question, most = 3) {
    const q = question.toLowerCase().trim(), one = names.find(n => new RegExp('\\b' + short(n) + '\\b').test(q))
    const past = /\b(commits?|recent|history|latest)\b/.test(q), code = /\b(functions?|python|typescript|implementation|code)\b/.test(q)
    const terms = [...new Set(words(q).filter(w => !kinds.has(w) && !names.some(n => short(n) === w) && w !== 'worldcup'))]
    const keys = [...new Set(terms.flatMap(w => [w, same[w]].filter(v => df.has(v))))]
    if (terms.length && !keys.length || !terms.length && !one && !past) return []
    const like = n => keys.reduce((s, w) => s + Math.log(((freq.get(n).get(w) || 0) + 1) / (size.get(n) + vocab.size)), 0), lead = names.slice().sort((a, b) => like(b) - like(a))[0], hits = []
    for (const d of docs) {
      const [n, file, text, , type] = d.row
      if (/^(SECURITY|CONTRIBUTING)/.test(file) || text.includes('-->') || text.startsWith('#') || type === 'Evidence' && (text.length < 45 || text.includes(' | ')) || text.startsWith('```') || one && one !== n || past !== (type === 'History') || code && !past && type !== 'Code') continue
      let score = 0, hit = 0
      for (const w of keys) { const c = d.tf.get(w); if (c) { hit++; score += Math.log(1 + docs.length / df.get(w)) * c * 2.2 / (c + .6 + .6 * d.len / 32) } }
      if (!hit && keys.length) continue
      if (type === 'Evidence' && !code) score += 3
      if (!one && n === lead) score += 1.4
      if (file === 'ENGINEERING.md' && hit && type === 'Evidence') score += 6
      if (past) score += Date.parse(file.slice(-10)) / 864e5 || 0
      if (keys.includes('quarantined') && text.includes('quarantined')) score += 15
      hits.push([score, d.row])
    }
    const seen = new Set, best = []; hits.sort((a, b) => b[0] - a[0])
    for (const [score, r] of hits) { const id = past && !one ? r[0] : r[2]; if (!past && score < hits[0][0] * .4 || seen.has(id)) continue; seen.add(id); best.push(r); if (best.length === most) break }
    return best
  } }
}
