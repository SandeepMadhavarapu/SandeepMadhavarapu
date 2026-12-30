// Search over this page and lines from my own repositories. No model writes the answer: every result links to where it says so.
const stop = new Set('a an the i did do does how what who why which for of on about my your and in his is that this to from with has are he me use used it show sandeep work works working projects project tell can where have at was uses handle prevent you when if'.split(' '))
const same = { leakage: 'quarantined', leak: 'quarantined', cheat: 'quarantined', cheating: 'quarantined', mask: 'masks', redaction: 'masked', privacy: 'identifiers', private: 'identifiers', masks: 'masked', scores: 'poisson', simulate: 'poisson', failures: 'limitations', failure: 'limitations', limits: 'limitations', backend: 'server', python: 'py', typescript: 'ts', missing: 'unable', functions: 'def', function: 'def' }
const kinds = new Set(['commit', 'commits', 'recent', 'history', 'latest', 'code', 'implementation'])
const words = s => s.toLowerCase().replaceAll('_', ' ').match(/[a-z0-9]+/g)?.filter(w => w.length > 1 && !stop.has(w)) || []
export const called = { 'ClaimGuard-Hackathon': 'ClaimGuard', urithi: 'Urithi', 'angstrom-lab': 'Angstrom Lab', AAC: 'AAC Lab', 'worldcup-oracle': 'WorldCup Oracle' }

// Questions this page answers itself: [what was asked, the answer, where it says so]. home-check.cjs compares the figures with the page.
export const page = [
  [/\b(gpa|grades?|dean|school|university|college|degree|major|student|studying|graduat\w*|mason|gmu)\b/, 'B.S. Computer Science at George Mason University, class of 2029. 3.82 GPA, Dean’s List.', 'gmu'],
  [/\b(looking for|hir(e|ing)|available|availability|internships?|summer|2027|roles?|open to|start date)\b/, 'Looking for a Summer 2027 internship in software engineering or applied ML.', 'contact'],
  [/\b(languages?|skills?|stack|tools|frameworks?|technolog\w+)\b|\b(know|used?|good at|experience (with|in))\b.*\b(python|typescript|javascript|sql|java|c|react|next|node|postgresql|supabase|firebase|pytorch|scikit|docker)\b/, 'I work in Python, TypeScript, JavaScript, SQL, Java and C++, with React, Next.js, Node.js, PostgreSQL, Supabase, Firebase, PyTorch, scikit-learn, Docker and GitHub Actions. I’m learning C.', 'tools'],
  [/\b(languages?|speak|spoken|bilingual|hindi|telugu|french)\b/, 'I speak English, Telugu, Hindi and beginner French.', 'speak'],
  [/\b(certificat\w+|certified|courses?|credentials?)\b/, '22 certificates, and each one opens the issuer’s own page. Thirteen are for building with AI agents, graphs and SQL.', 'certificates'],
  [/\b(experience|jobs?|employ\w+|worked|work history|companies)\b/, 'Intern at the Immigrant Hall of Honor, offered Dec 2026. Student employee at Southside Dining Hall, Jan to Aug 2026. Python programming intern at Soft Consult in Nairobi, Jul 2024.', 'about'],
  [/\b(awards?|won|win|winner|achievements?|hackathons?|challengex|prizes?|accomplish\w*)\b/, '1st at ChallengeX, Fall 2026. Eight weeks, one museum website project, ten fact-checked profiles.', 'cx'],
  [/\b(awards?|achievements?|leader\w*|led|captain|accomplish\w*|prefect|scholar\w*)\b/, 'Football captain and class prefect. I led a team of three through to the World Scholar’s Cup Global Round in Bangkok.', 'outside'],
  [/\b(football|soccer|messi|goals?|sports?)\b/, 'Football captain. Inter-house winner, 2020 to 2025, and school team, under 18, in Nairobi. You can take a penalty here.', 'ball'],
  [/\bchess\b/, 'I’ve played chess since 2018. An engine I wrote plays Black for me here, so try to beat it.', 'cb'],
  [/\b(badminton|sports?)\b/, 'I play badminton too. Hit the shuttle as it reaches your racket.', 'bad'],
  [/\b(volunteer\w*|charity|community|hobb\w+|free time|for fun|outside|interests?)\b/, 'Football, chess and badminton, plus volunteering: a children’s home, a donation drive, tree planting and school events.', 'outside'],
  [/\b(contact|email|e-mail|reach|linkedin|message|talk to)\b/, 'My email, LinkedIn, GitHub and résumé are at the end of this page.', 'contact'],
  [/\b(resume|résumé|cv)\b/, 'My résumé is one page. You can open it here.', 'cv'],
  [/\b(from|live|based|located|location|nairobi|kenya|virginia|fairfax)\b/, 'I’m from Nairobi and I study in Virginia.', 'trip'],
  [/\b(who are you|who is sandeep|about you|about yourself|introduce|about sandeep)\b/, 'I’m Sandeep. I study computer science at George Mason University, class of 2029, and I build software for what’s missing.', 'top'],
  [/\b(best|proud\w*|favou?rite|strongest|biggest|first look)\b/, 'Start with SILENCE. I matched New York’s flood sensors to 311 calls across 59 storms, and 76 of 209 measured floods had no report nearby.', 'silence'],
  [/\b(what|which|show|list|your)\b.*\b(projects|built|build|made|apps?)\b/, 'My main projects are SILENCE, Kusi, Vela, First Night, ClaimGuard, Urithi, Hollow Twin and PathWise.', 'work'],
  [/\b(wrong|fail\w*|mistakes?|weakness\w*|learn(ed|t)|challenges?)\b/, 'Four results went wrong, and I published them with their sources.', 'wrong'],
  [/\b(how|do|you|your)\b.*\b(tests?|testing|tested|quality|reliable)\b/, 'PathWise has six test suites and 456 assertions. Kusi passed 885,000 generated money cases. You can try to break six projects yourself.', 'break']
]
const unsaid = /\b(visa|sponsor\w*|authori[sz]ation|citizen\w*|salary|pay|age|old are you|phone|address|birthday|married|religion)\b/
const tiles = { silence: /silence/, kusi: /kusi/, vela: /vela/, night: /first night/, claims: /claim ?guard/, urithi: /urithi/, hollow: /hollow twin/, path: /path ?wise/, heat: /angstrom/, aac: /\baac\b/, study: /llm|efficiency study/, cup: /oracle|world ?cup/, mediz: /mediz/, ihh: /hall of honou?r/, helios: /helios/, radar: /triagent|radar/, zuri: /zuri/, meridian: /meridian/, verify: /verify ?tech/ }
const flaws = { silence: 'w1x', claims: 'w2x', urithi: 'w3x', aac: 'w4x' }
const plain = new Set('tell explain describe summary summarise summarize overview purpose problem solve mean code repo app film watch see did made built build why more it its me'.split(' '))

// What the page says: null = ask the repositories, [] = the page doesn't say. read(id) gives a project tile's own words.
export function onPage(question, read, hasCode = () => false) {
  const q = question.toLowerCase().trim(), id = Object.keys(tiles).find(k => tiles[k].test(q))
  if (id) {
    if (flaws[id] && /\b(limit\w*|wrong|fail\w*|mistakes?|weak\w*)\b/.test(q)) return [[read(flaws[id]), flaws[id]]]
    const rest = words(q.replace(tiles[id], ' ')).filter(w => !plain.has(w) && w !== 'lab')
    return rest.length && hasCode(q) ? null : [[read(id), id]]
  }
  if (/\b(commits?|recent\w*|history|latest)\b/.test(q)) return null
  if (unsaid.test(q)) return []
  const found = page.filter(([ask]) => ask.test(q)).slice(0, 2)
  return found.length ? found.map(([, text, at]) => [text, at]) : null
}

// A sentence in a README is often split over several lines, so put it back together.
function whole(rows) {
  const out = []; let at = 0
  for (const r of rows) {
    const last = out.at(-1), [url, line] = r[3].split('#L')
    if (last && r[4] === 'Evidence' && last[4] === 'Evidence' && last[3].split('#L')[0] === url && +line === at + 1 && !/[.!?:|]$/.test(last[2].trim()) && !/^([#>|*-]|\d+\.|```)/.test(r[2].trim()) && !last[2].startsWith('#') && last[2].length < 420) last[2] += ' ' + r[2].trim()
    else out.push([...r])
    at = +line
  }
  return out
}

export function library(lines) {
  const rows = whole(lines)
  const names = [...new Set(rows.map(r => r[0]))], df = new Map, freq = new Map(names.map(n => [n, new Map])), size = new Map(names.map(n => [n, 0])), vocab = new Set
  const docs = rows.map(row => {
    const tf = new Map, list = words(row[1] + ' ' + row[2]), f = freq.get(row[0])
    for (const w of list) { vocab.add(w); f.set(w, (f.get(w) || 0) + 1); tf.set(w, (tf.get(w) || 0) + 1) }
    size.set(row[0], size.get(row[0]) + list.length); for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1)
    return { row, tf, len: list.length }
  })
  const short = n => n.toLowerCase().split('-')[n === 'worldcup-oracle' ? 1 : 0]
  return { size: rows.length, projects: names.length, has: q => names.some(n => new RegExp('\\b' + short(n) + '\\b').test(q.toLowerCase())), find(question, most = 3) {
    const q = question.toLowerCase().trim(), one = names.find(n => new RegExp('\\b' + short(n) + '\\b').test(q))
    const past = /\b(commits?|recent|history|latest)\b/.test(q), code = /\b(functions?|python|typescript|implementation|code)\b/.test(q)
    const terms = [...new Set(words(q).filter(w => !kinds.has(w) && !names.some(n => short(n) === w) && w !== 'worldcup'))]
    const keys = [...new Set(terms.flatMap(w => [w, same[w]].filter(v => df.has(v))))]
    if (terms.length && !keys.length || !terms.length && !one && !past) return []
    const like = n => keys.reduce((s, w) => s + Math.log(((freq.get(n).get(w) || 0) + 1) / (size.get(n) + vocab.size)), 0), lead = names.slice().sort((a, b) => like(b) - like(a))[0], hits = []
    for (const d of docs) {
      const [n, file, text, , type] = d.row
      if (/^(SECURITY|CONTRIBUTING)/.test(file) || text.includes('-->') || text.startsWith('#') || type === 'Evidence' && (text.length < 45 || text.includes(' | ') || text.split(' · ').length > 2) || text.startsWith('```') || one && one !== n || past !== (type === 'History') || code && !past && type !== 'Code') continue
      let score = 0, hit = 0
      if (!one && terms.filter(w => d.tf.has(w) || d.tf.has(same[w])).length < terms.length / 2) continue
      for (const w of keys) { const c = d.tf.get(w); if (c) { hit++; score += Math.log(1 + docs.length / df.get(w)) * c * 2.2 / (c + .6 + .6 * d.len / 32) } }
      if (!hit && keys.length) continue
      if (type === 'Evidence' && !code) score += 3
      if (/(^|\/)tests?\b/.test(file)) score -= 4
      if (!one && n === lead) score += 1.4
      if (file === 'ENGINEERING.md' && hit && type === 'Evidence') score += 6
      if (past) score += Date.parse(file.slice(-10)) / 864e5 || 0
      if (keys.includes('quarantined') && text.includes('quarantined')) score += 15
      hits.push([score, d.row])
    }
    if (!code && hits.some(h => h[1][4] === 'Evidence')) for (let i = hits.length; i--;) if (hits[i][1][4] === 'Code') hits.splice(i, 1)
    const seen = new Set, best = []; hits.sort((a, b) => b[0] - a[0])
    for (const [score, r] of hits) { if (!past && score < hits[0][0] * .4 || seen.has(r[2]) || past && !one && seen.has(r[0])) continue; seen.add(r[2]).add(r[0]); best.push(r); if (best.length === most) break }
    if (!best.length && one) return null
    return best
  } }
}
