// Reads a job post in the browser and lines it up with my work. Nothing is sent anywhere, and no model writes the result.
// Every "yes" and "partly" links to the place that shows it. "No" means my public work doesn't show it yet.
const at = (repo, sha, owner = 'SandeepMadhavarapu') => path => `https://github.com/${owner}/${repo}/blob/${sha}/${path}`
const silence = at('SILENCE', '0bef059e0b2160fd956081c1fbadb7c815f4883c'), urithi = at('urithi', '2606ecbac48e2239c8c91876e449c8e960e749be'), claims = at('ClaimGuard-Hackathon', '211e702ea15306ed771a17fc8ac268bfbf72b74c'), path = at('PathWise', 'ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5')
const heat = at('angstrom-lab', 'af8a500cf685c5705ce0168af971edc5e93531dd'), aac = at('AAC', '62286b23d3b09605385121417fb5bf98267b0514'), study = at('llm_efficiency_attack', '330882541072ac63a188edb6c98b33369e7a2959'), maze = at('MazeRunner', 'bd4dbc8f45eddfae9c27efcb6a5fd215f6860176'), video = at('TechVideos', '56bee4babc9d91e116f16fa0d55c3a2c4450ee1d')
const twin = n => 'https://github.com/anudeep-bonagiri/hollow-twin/pull/' + n
export const names = { silence: 'SILENCE', kusi: 'Kusi', vela: 'Vela', claims: 'ClaimGuard', urithi: 'Urithi', hollow: 'Hollow Twin', path: 'PathWise', heat: 'Angstrom Lab', aac: 'AAC Lab', study: 'LLM efficiency study', verify: 'VerifyTech', cup: 'WorldCup Oracle' }

// [name, what a post calls it, status, my answer, project tiles, proof]
export const skills = [
  ['Python', /\bpython\b/i, 'yes', 'I wrote SILENCE’s flood models and evaluation in Python.', 'silence heat', silence('lab/models.py')],
  ['TypeScript', /\btypescript\b/i, 'yes', 'PathWise’s eleven rule engines are in TypeScript.', 'path urithi', path('ENGINEERING.md')],
  ['JavaScript', /\bjavascript\b|\bES6\b/i, 'yes', 'This page is plain JavaScript with no libraries, 3D opening included.', 'claims', '#how'],
  ['Java', /\bjava\b/i, 'yes', 'I wrote a maze solver in Java.', '', maze('MazeSolver.java')],
  ['C++', /\bC\+\+/i, 'yes', 'I wrote ESP32 firmware for Hollow Twin’s sensors.', 'hollow heat', twin(8)],
  ['C', /(?<![\w+#.&'’-]|Series )C(?![\w+#&'’-])/, 'part', 'I’ve completed a low-level programming course in C. No public project in it yet.', '', 'show/Sandeep-Madhavarapu-Resume.pdf'],
  ['SQL', /\bSQL\b|\brelational databases?\b/i, 'yes', 'I passed HackerRank’s SQL (Advanced) test and wrote Urithi’s database rules in SQL.', 'urithi', urithi('supabase/migrations/20261213000001_atomic.sql')],
  ['PostgreSQL', /\bpostgres(ql)?\b/i, 'yes', 'Urithi locks database rows so a payout step can’t run twice.', 'urithi', urithi('supabase/migrations/20261213000001_atomic.sql')],
  ['Swift and iOS', /\bSwift(UI)?\b|\biOS\b/, 'yes', 'ClaimGuard has a native iPhone app in SwiftUI.', 'claims', claims('ios/ClaimGuard/Sources/ClaimGuardApp.swift')],
  ['React', /\bReact(\.?js)?\b(?! Native)|\breact\.?js\b/, 'yes', 'Urithi, PathWise and WorldCup Oracle are built with React.', 'urithi path cup', urithi('app/check/page.tsx')],
  ['Next.js', /\bnext\.?js\b/i, 'yes', 'Urithi and WorldCup Oracle run on Next.js.', 'urithi cup', urithi('next.config.ts')],
  ['Node.js', /\bnode(\.?js)?\b/i, 'yes', 'I wrote Hollow Twin’s backend in Node.js.', 'hollow urithi', twin(1)],
  ['HTML and CSS', /\bHTML5?\b|\bCSS3?\b|\btailwind\b/i, 'yes', 'You’re looking at it. I built this page by hand.', '', '#how'],
  ['Front end', /\bfront[- ]?end\b|\bweb (apps?|applications?|development)\b|\buser interfaces?\b/i, 'yes', 'I’ve built web apps in React and this page without a framework.', 'path urithi', '#work'],
  ['Back end', /\bback[- ]?end\b|\bserver[- ]side\b/i, 'yes', 'I wrote the backend API for Hollow Twin.', 'hollow urithi', twin(1)],
  ['Full stack', /\bfull[- ]?stack\b/i, 'yes', 'Urithi covers screens, server and database rules.', 'urithi', urithi('README.md')],
  ['APIs', /\bREST(ful)?\b|\bAPIs?\b/, 'yes', 'I wrote Hollow Twin’s backend API and use FastAPI in SILENCE.', 'hollow silence', twin(1)],
  ['FastAPI', /\bfastapi\b/i, 'yes', 'SILENCE serves its results through FastAPI.', 'silence', silence('lab/app.py')],
  ['Supabase', /\bsupabase\b/i, 'yes', 'Urithi’s database access rules run on Supabase.', 'urithi', urithi('supabase/migrations/20261210000001_initial_schema.sql')],
  ['Firebase', /\bfirebase\b/i, 'yes', 'ClaimGuard uses Firebase AI Logic for on-device models.', 'claims', claims('evidence-review/firebase-ai.mjs')],
  ['Docker', /\bdocker\b|\bcontaineri[sz]\w+|\bcontainers\b/i, 'yes', 'SILENCE and Urithi both build and run in Docker.', 'urithi silence', urithi('Dockerfile')],
  ['CI/CD', /\bCI\s*\/\s*CD\b|\bcontinuous (integration|delivery|deployment)\b|\bgithub actions\b/i, 'yes', 'GitHub Actions tests my projects and publishes this page.', 'urithi path', urithi('.github/workflows/ci.yml')],
  ['Git', /\bgit(hub|lab)?\b(?! actions)|\bversion control\b/i, 'yes', 'All my public code is on GitHub, with its history.', '', 'https://github.com/SandeepMadhavarapu'],
  ['Testing', /\b(unit|automated|integration|software) test(s|ing)?\b|\btest(ing)? (suites?|automation|frameworks?|coverage)\b|\bwell[- ]tested\b|\bwrit\w+ tests\b|\bquality assurance\b/i, 'yes', 'PathWise has six test suites with 456 assertions.', 'path urithi kusi', path('README.md')],
  ['Playwright', /\bplaywright\b|\bend[- ]to[- ]end test\w*|\bE2E\b/i, 'yes', 'Urithi runs browser tests with Playwright.', 'urithi', urithi('package.json')],
  ['Machine learning', /\bmachine learning\b|\bML\b/i, 'yes', 'SILENCE ranks flood risk, and I held out whole storms to test it.', 'silence', silence('lab/eval.py')],
  ['PyTorch', /\bpytorch\b/i, 'yes', 'My audio encoder and LLM study are written in PyTorch.', 'aac study', aac('gpuaac/mdct.py')],
  ['Hugging Face', /\bhugging ?face\b|\btransformers\b/i, 'yes', 'My LLM study runs Hugging Face models.', 'study', study('examples/heldout_evaluation.py')],
  ['scikit-learn', /\bscikit[- ]learn\b|\bsklearn\b/i, 'yes', 'SILENCE’s models use scikit-learn.', 'silence', silence('lab/models.py')],
  ['XGBoost', /\bxgboost\b|\bgradient boosting\b/i, 'yes', 'SILENCE compares an XGBoost model with simpler ones.', 'silence', silence('lab/models.py')],
  ['pandas', /\bpandas\b/i, 'yes', 'SILENCE joins sensor readings and 311 calls with pandas.', 'silence', silence('lab/data.py')],
  ['NumPy', /\bnumpy\b|\bscipy\b/i, 'yes', 'Angstrom Lab’s heat analysis uses NumPy.', 'heat silence', heat('src/angstrom_lab/analysis/angstrom.py')],
  ['MLflow', /\bmlflow\b|\bexperiment tracking\b/i, 'yes', 'SILENCE tracks its model runs with MLflow.', 'silence', silence('lab/run.py')],
  ['Data analysis', /\bdata (analysis|analytics|science|scientist)\b|\banaly[sz]\w* (large )?data(sets?)?\b/i, 'yes', 'I matched flood sensors to 311 calls across 59 storms.', 'silence', 'research.html'],
  ['Data pipelines', /\bdata (pipelines?|engineering|processing)\b|\bETL\b/i, 'yes', 'SILENCE cleans and joins two public data sources.', 'silence', silence('lab/data.py')],
  ['Data visualization', /\b(data )?visuali[sz]ations?\b|\bdashboards?\b/i, 'yes', 'You can replay every storm on SILENCE’s map.', 'silence', 'replay/'],
  ['Statistics', /\bstatistic(s|al)\b|\bprobability\b/i, 'yes', 'I report uncertainty too. SILENCE’s 1.6-point gain could be chance, and I said so.', 'silence', '#w1x'],
  ['LLMs', /\bLLMs?\b|\blarge language models?\b|\bgenerative AI\b|\bgen ?AI\b|\bprompt engineering\b/i, 'yes', 'ClaimGuard uses on-device models, and I ran a study on making models talk longer.', 'claims study', claims('evidence-review/firebase-ai.mjs')],
  ['NLP', /\bNLP\b|\bnatural language\b/i, 'yes', 'My LLM study measures how small edits change a model’s answers.', 'study', study('examples/heldout_evaluation.py')],
  ['AI agents', /\b(AI|LLM|autonomous|intelligent) agents?\b|\bagentic\b|\bMCP\b/i, 'part', 'I hold a Microsoft Applied Skills credential for building agents, plus courses on MCP and subagents.', '', '#certificates'],
  ['Claude API', /\bclaude\b|\banthropic\b/i, 'yes', 'VerifyTech drafts its stories with the Claude API.', 'verify', video('write_story.py')],
  ['Deep learning', /\bdeep learning\b|\bneural networks?\b/i, 'part', 'I use PyTorch and pretrained models. My public work doesn’t train a large network.', 'study', study('examples/heldout_evaluation.py')],
  ['Computer vision', /\bcomputer vision\b|\bOCR\b|\bimage (processing|recognition)\b/i, 'yes', 'ClaimGuard reads scanned documents on the device.', 'claims', claims('README.md')],
  ['GPUs', /\bGPUs?\b|\bCUDA\b/, 'part', 'AAC Lab is built to run on a GPU. I haven’t timed it on one yet.', 'aac', '#w4x'],
  ['Linux', /\blinux\b|\bunix\b/i, 'part', 'My containers and automatic tests run on Linux.', 'urithi', urithi('Dockerfile')],
  ['Neo4j', /\bneo4j\b|\bgraph databases?\b|\bcypher\b/i, 'part', 'I hold two Neo4j certificates. No public project uses it yet.', '', '#np'],
  ['Algorithms', /\balgorithms?\b|\bdata structures?\b/i, 'yes', 'I wrote the chess engine on this page, search and scoring included.', '', '#bench'],
  ['Object-oriented', /\bobject[- ]oriented\b|\bOOP\b/i, 'yes', 'My maze solver is written in Java classes.', '', maze('MazeSolver.java')],
  ['Security', /(?<!social |job )\b(cyber|application |information )?security\b(?! clearance)/i, 'yes', 'Urithi limits each person to their own rows and scans its code on every push.', 'urithi', urithi('supabase/migrations/20261210000001_initial_schema.sql')],
  ['Concurrency', /\bconcurren(t|cy)\b|\bmulti-?thread\w*/i, 'yes', 'Urithi handles racing copies of the same payout.', 'urithi', '#w3x'],
  ['Distributed systems', /\bdistributed (systems?|computing|services)\b|\bscalab(le|ility)\b/i, 'part', 'Urithi handles duplicate and out-of-order payout messages. I haven’t shown a system across many servers.', 'urithi', urithi('README.md')],
  ['Performance', /\b(performance|latency) (optimi[sz]ation|tuning|engineering)\b|\boptimi[sz]\w* (performance|latency|speed)\b|\blow[- ]latency\b/i, 'yes', 'This page’s opening runs about 67,000 springs live. The numbers are on the page.', 'aac', '#raw'],
  ['3D graphics', /\bthree\.?js\b|\bwebgl\b|\b3D\b|\bcomputer graphics\b/i, 'yes', 'I wrote the 3D opening of this page in WebGL.', '', '#raw'],
  ['Embedded', /\bembedded\b(?! (in|with|within|on)\b)|\bfirmware\b|\bmicrocontrollers?\b|(?<!NYSE: ?)\bIoT\b|\barduino\b|\bESP32\b/i, 'yes', 'I wrote ESP32 firmware for two projects.', 'hollow heat', twin(8)],
  ['Cloud', /\bcloud\b(?! ?(run|functions))/i, 'part', 'My apps run on hosted services like Vercel, Supabase and Firebase. I haven’t managed cloud servers.', 'claims urithi', claims('README.md')],
  ['AWS', /\bAWS\b|\bamazon web services\b/i, 'part', 'I’ve taken a course on using Claude with Amazon Bedrock. No public project on AWS yet.', '', '#certificates'],
  ['Azure', /\bazure\b/i, 'part', 'My Microsoft Applied Skills credential covers agents in Microsoft Foundry. No public project on Azure yet.', '', '#ms'],
  ['Google Cloud', /\bGCP\b|\bgoogle cloud\b/i, 'part', 'ClaimGuard uses Firebase, which is Google’s. Nothing public on the rest of Google Cloud yet.', 'claims', claims('evidence-review/firebase-ai.mjs')],
  ['Research', /\bresearch (experience|background|papers?|skills?|projects?|training|interns?|internships?|methods|scientists?|engineers?)\b|\b(published?|publishing|conduct\w*|independent|academic|applied|ML|AI|original|share) research\b|\bresearchers?\b/i, 'yes', 'SILENCE has a research brief, with its limits written beside the result.', 'silence study', 'research.html'],
  ['Payments and finance', /\bfin-?tech\b|\bpayments?\b|\bbanking\b|\bfinancial (services|products|technology)\b/i, 'yes', 'Kusi, Vela and Urithi are all about people’s money.', 'urithi kusi vela', '#kusi'],
  ['Healthcare', /\bhealth ?care\b(?!,? (benefits|coverage|insurance|plans?))|\bmedical (devices?|records?|imaging|data|software|documents?)\b|\bclinical\b|\bpatients?\b/i, 'yes', 'ClaimGuard checks hospital documents, and First Night checks medicines after a hospital stay.', 'claims', '#claims'],
  ['Climate and maps', /\bclimate\b|\bgeospatial\b|\bGIS\b|\bflood\w*/i, 'yes', 'SILENCE maps floods in New York that nobody reported.', 'silence', '#silence'],
  ['Audio and signals', /\baudio\b|\bsignal processing\b|\bDSP\b/i, 'yes', 'AAC Lab is an audio encoder I took apart to find the slow parts.', 'aac heat', '#aac'],
  ['Teamwork', /\bteam ?work\b|\bteam player\b|\bcollaborat\w+|\bcross[- ]functional\b/i, 'yes', 'I built Hollow Twin in a team of three. Four of my pull requests were merged.', 'hollow', twin(6)],
  ['Leadership', /\bleadership (skills?|experience|qualit\w+|roles?|potential)\b|\b(demonstrated|proven|show\w*) leadership\b|\bself[- ]starter\b|\b(take|takes|taking) (ownership|initiative)\b/i, 'yes', 'I captained my school football team and led a team to the World Scholar’s Cup Global Round.', '', '#outside'],
  ['Communication', /\bcommunication skills?\b|\b(strong|excellent|good|great|clear|effective|written|verbal|technical) (and \w+ )?communicat(ion|or)s?\b|\bcommunicate (\w+ly|\w+ ideas|assumptions|results|findings|technical)\b|\btechnical writing\b|\bdocumentation\b/i, 'yes', 'I write up what worked and what didn’t. Read the SILENCE brief.', 'silence', 'research.html'],
  ['Hackathons', /\bhackathons?\b/i, 'yes', '1st at ChallengeX, Fall 2026, over eight weeks.', '', '#cx'],
  ...[['Go', /\b[Gg]olang\b|\bGo(?=[,/)]| or | and (?!to\b))|(?<=(,|\/|\bor|\band) ?)\bGo(?=\s*($|[.;)]))/m], ['Rust', /\bRust\b/], ['React Native', /\bReact Native\b/i], ['UIKit', /\bUIKit\b/], ['DynamoDB', /\bdynamo ?db\b/i], ['Observability', /\bobservability\b/i], ['Kotlin', /\bkotlin\b/i], ['Android', /\bandroid\b/i], ['Scala', /\bScala\b/], ['Ruby', /\bruby( on rails)?\b/i], ['PHP', /\bPHP\b/], ['C# and .NET', /\bC#|\.NET\b/], ['R', /(?<![\w&'’])R(?=[,/)]| or | and )/], ['MATLAB', /\bmatlab\b/i],
    ['Angular', /\bAngular(JS)?\b/], ['Vue', /\bvue(\.?js)?\b/i], ['Django', /\bdjango\b/i], ['Flask', /\bflask\b/i], ['Spring', /\bspring ?boot\b|\bSpring framework\b/i], ['Kubernetes', /\bkubernetes\b|\bk8s\b/i], ['Terraform', /\bterraform\b|\binfrastructure as code\b/i], ['Kafka', /\bkafka\b/i], ['Spark', /\b(apache |py)spark\b|\bSpark\b/], ['Hadoop', /\bhadoop\b/i], ['Airflow', /\bairflow\b/i], ['Snowflake', /\bsnowflake\b/i], ['BigQuery', /\bbigquery\b/i], ['Redis', /\bredis\b/i], ['MongoDB', /\bmongo ?db\b|\bNoSQL\b/i], ['GraphQL', /\bgraphql\b/i], ['gRPC', /\bgrpc\b/i], ['Elasticsearch', /\belasticsearch\b/i], ['Microservices', /\bmicro-?services?\b/i],
    ['TensorFlow', /\btensorflow\b|\bkeras\b/i], ['JAX', /\bJAX\b/], ['Reinforcement learning', /\breinforcement learning\b/i], ['Recommender systems', /\brecommend(er|ation) (systems?|engines?)\b/i], ['RAG', /\bRAG\b|\bretrieval[- ]augmented\b|\bvector databases?\b/], ['A/B testing', /\bA\/B test\w*/i], ['Tableau', /\btableau\b/i], ['Power BI', /\bpower ?bi\b/i], ['Figma', /(?<=\b(in|with|using|like|or|and) )Figma\b(?! is|’s)|\bFigma(?=[,/])/], ['Selenium', /\bselenium\b/i], ['Jenkins', /\bjenkins\b/i], ['Unity', /\bUnity ?3D\b|\bUnity (engine|game)\b|\bUnity(?=[,/)]| or )/], ['Unreal', /\bunreal( engine)?\b/i], ['ROS', /\bROS2?\b/], ['Robotics', /\brobotics?\b/i], ['FPGA', /\bFPGAs?\b|\bverilog\b/i], ['Compilers', /\bcompilers?\b/i], ['Operating systems', /\boperating systems?\b/i], ['Agile', /\bagile\b|\bscrum\b/i]
  ].map(([n, re]) => [n, re, 'no', 'My public work doesn’t show this yet.', '', ''])
]

const ask = 'I haven’t put that on this page. Please email me and ask.'
// The parts of a post that depend on numbers and dates
const facts = [
  ['Summer 2027', /\b(spring|summer|fall|autumn|winter)( internship| intern| term| semester)?,? 20\d\d\b|\b20\d\d (spring|summer|fall|winter)\b/i, m => { const right = /summer/i.test(m) && /2027/.test(m); return [right ? 'yes' : 'no', right ? 'That’s when I’m free.' : 'I’m looking for Summer 2027.', '#contact', right ? '' : m] }],
  ['Internship', /\bintern(ship)?s?\b|\bco-?op\b/i, () => ['yes', 'An internship in software engineering or applied ML is what I’m looking for.', '#contact']],
  ['Graduation date', /\b(graduat\w+|class of|degree conferral|expected (graduation|to graduate))\b[^.\n]{0,60}?\b20\d\d\b([^.\n]{0,40}?\b20\d\d\b)?( (or|and) (later|after|beyond|earlier|before))?/i, m => { const y = m.match(/20\d\d/g).map(Number), lo = Math.min(...y), hi = Math.max(...y), after = /\b(or later|onwards?|after|no earlier)\b/i.test(m), before = /\b(by|before|no later|earlier)\b/i.test(m), ok = y.length > 1 ? lo <= 2029 && 2029 <= hi : after ? lo <= 2029 : before ? hi >= 2029 : hi === 2029; return [ok ? hi === 2029 && !after ? 'part' : 'yes' : 'no', ok && hi === 2029 && !after ? 'I graduate in 2029. Please check the month with me.' : 'I graduate in 2029.', '#gmu'] }],
  ['GPA', /\bGPA\b[^.\n]{0,24}?\d(\.\d+)?|\b\d\.\d+\+?\s*(\/\s*4(\.0)?\s*)?(minimum |cumulative |or higher )?GPA\b/i, m => { const n = +m.match(/\d(\.\d+)?/)[0]; return [n > 4 ? 'part' : 3.82 >= n ? 'yes' : 'no', 'Mine is 3.82.', '#gmu'] }],
  ['Bachelor’s student', /\b(bachelor\S*|undergraduates?|BSc?\b|B\.S\.|computer science|CS degree|related field)\b/i, () => ['yes', 'I’m studying for a B.S. in Computer Science at George Mason University.', '#gmu']],
  ['Graduate degree', /\b(master[’']?s|M\.?S\.? degree|ph\.?d\.?|graduate degree|doctorate)\b/i, () => ['no', 'I’m a bachelor’s student.', '#gmu']],
  ['Years of experience', /\b(\d+|one|two|three|four|five|six|seven|eight|ten)\s*(\+|-\s*\d+|to \w+)?\s*years?\b[^.\n]{0,40}?\bexperience\b|\bexperience\b[^.\n]{0,20}\b\d+\+? years\b|\b\d+\+ years\b/i, () => ['no', 'I’m a student. My jobs so far are a one-month Python internship and a campus job.', '#about']],
  ['Full-time role', /\bfull[- ]time (role|position|employee|employment|job|opportunity)\b|\bnew grad(uate)?s?\b/i, () => ['no', 'I’m looking for an internship. I graduate in 2029.', '#contact']],
  ['Work authorization', /\b(visa|sponsor(ship)?|work authori[sz]ation|authori[sz]ed to work|citizen(ship|s)?|security clearance)\b/i, () => ['ask', ask, '#contact']],
  ['Location', /\b(on-?site|hybrid(?! (human|cloud|models?|search|apps?|systems?))|in[- ]office|relocat\w+)\b/i, () => ['ask', 'I study in Fairfax, Virginia. Please email me about where you’d need me.', '#contact']]
]

const where = href => !href ? '' : href[0] === '#' ? 'See it on this page' : href.includes('/pull/') ? 'See the pull request' : /resume/i.test(href) ? 'Open my résumé' : href === 'research.html' ? 'Read the brief' : href === 'replay/' ? 'Replay a storm' : href.endsWith('/SandeepMadhavarapu') ? 'Open my GitHub' : href.endsWith('.sql') ? 'See the SQL' : 'See ' + decodeURIComponent(href.split('/').at(-1))

export function match(post) {
  // Benefits and equal-opportunity text isn't asking for a skill. Blank it out, keeping every position the same.
  // So is a "Who we are" or "Benefits" section, until the next heading.
  const heading = l => { const t = l.trim(); return t && t.length < 60 && !/[.;,]$/.test(t) }
  const read = skipping => { let skip = false; return post.split('\n').map((l, n) => {
    if (heading(l)) skip = skipping && n > 0 && /^(who we are|about (?!the (role|job|position|internship|program|opportunity|work)\b|you\b|this\b)|our (mission|story|values|culture|company)|benefits|perks|compensation|what we offer|why (join|work|you[’']ll love)|pay (range|transparency)|life at)/i.test(l.trim())
    return skip || /\b(equal[- ]opportunity|regardless of|without regard to|reasonable accommodations?|401\(?k|dental|parental leave|paid time off)\b/i.test(l) ? ' '.repeat(l.length) : l }).join('\n') }
  const first = look(read(true)); return first.total > 2 ? first : look(read(false))
}

function look(text) {
  const items = [], spans = []
  // "Nice to have" sections and lines don't count as requirements
  let soft = false, pos = 0; const optional = []
  for (const line of text.split('\n')) {
    const head = line.trim().length < 60 && !/[.;]$/.test(line.trim())
    if (head && /\b(nice[- ]to[- ]have|preferred|bonus|plus(es)?|desired)\b/i.test(line)) soft = true
    else if (head && /\b(required|requirements?|must|responsibilit\w+|qualifications|what you|about|who you|benefits|you[’']ll|you will)\b/i.test(line)) soft = false
    if (soft || /\b(nice to have|preferred|a plus|bonus|ideally)\b/i.test(line)) optional.push([pos, pos + line.length])
    pos += line.length + 1
  }
  const isSoft = i => optional.some(([a, b]) => a <= i && i <= b)
  const add = (name, re, get) => {
    const line = i => text.slice(text.lastIndexOf('\n', i) + 1, (text.indexOf('\n', i) + 1 || text.length + 1) - 1)
    let hits = [...text.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))]
    // "A degree in Statistics or Data Science" names a course, not a skill
    if (/^(Statistics|Data analysis|Machine learning|Research|Robotics)$/.test(name)) hits = hits.filter(h => !/\b(degree|major(ing)?|field of study|related field|relevant field|Bachelor|Master|ph\.?d)/i.test(line(h.index)))
    if (!hits.length) return
    // Internship posts often say "full-time position" in the pay notes
    if (name === 'Full-time role' && /\bintern/i.test(text.slice(0, 200))) return
    // "BS, MS or PhD" welcomes a bachelor's student
    if (name === 'Graduate degree' && hits.every(h => /\b(bachelor|undergrad|BS\b|B\.S)/i.test(line(h.index)))) return
    // A post only for graduate students isn't met by studying the same subject
    if (name === 'Bachelor’s student' && !/\b(bachelor|undergrad|BSc?\b|B\.S)/i.test(text) && /\b(master[’']?s|ph\.?d)\b/i.test(text)) return
    const [status, answer, href, called] = get(hits[0][0]), id = items.length
    items.push({ id, fact: get.fact, name: called || name, status, answer, href, where: where(href), tiles: get.tiles || [], optional: hits.every(h => isSoft(h.index)), first: hits[0].index })
    for (const h of hits) spans.push([h.index, h.index + h[0].length, id])
  }
  for (const [name, re, get] of facts) { const fact = m => get(m); fact.fact = true; add(name, re, fact) }
  for (const [name, re, status, answer, tiles, href] of skills) { const get = () => [status, answer, href]; get.tiles = tiles ? tiles.split(' ') : []; add(name, re, get) }
  // Longest highlight wins where two overlap, and a skill only found inside another one's highlight is dropped
  spans.sort((a, b) => b[1] - b[0] - (a[1] - a[0]) || a[0] - b[0])
  const kept = []; for (const s of spans) if (!kept.some(k => s[0] < k[1] && k[0] < s[1])) kept.push(s)
  const live = new Set(kept.map(s => s[2])), list = items.filter(i => live.has(i.id)).sort((a, b) => a.first - b.first)
  // "Python, Go or Rust" and "one of these" are a choice, so one match covers the rest
  kept.sort((a, b) => a[0] - b[0])
  const cover = group => { const yes = group.map(s => items[s[2]]).find(i => i.status === 'yes'); if (yes) for (const s of group) { const i = items[s[2]]; if (i.status === 'no' || i.status === 'part') i.choice = yes.name } }
  for (let a = 0; a < kept.length;) {
    let b = a, end = -1; while (kept[b + 1]) { const gap = text.slice(kept[b][1], kept[b + 1][0]); if (!/^\s*(,|\/|or|, ?or|and\/or)\s*$/i.test(gap) || gap.includes('\n')) break; b++; if (/or|\//i.test(gap)) end = b }
    if (end > a) cover(kept.slice(a, end + 1)); a = b + 1
  }
  for (const m of text.matchAll(/\b(one of|one or more|at least one|any of|such as|e\.g\.)([^\n;]*?)(?=\.\s|\.?$|\n|;)/gim)) cover(kept.filter(s => s[0] >= m.index && s[1] <= m.index + m[0].length))
  for (const i of list) if (i.choice) i.answer = i.status === 'no' ? `The post gives a choice here, and ${i.choice} covers it.` : i.answer
  const must = list.filter(i => !i.optional && !i.choice && i.status !== 'ask'), score = {}
  for (const i of list) i.tiles.forEach((t, n) => { if (i.status !== 'no') (score[t] ||= { id: t, points: 0, for: [] }).points += (i.optional ? .5 : 1) * (n ? .6 : 1), score[t].for.push(i.name) })
  const people = /^(Teamwork|Leadership|Communication|Hackathons|Research)$/, tech = list.filter(i => !i.fact && !people.test(i.name)).length
  const blockers = list.filter(i => i.fact && i.status === 'no' && !i.optional).map(i => i.name)
  return { items: list, spans: kept, blockers, thin: list.length > 0 && tech < 3, shown: must.filter(i => i.status === 'yes').length, total: must.length, open: Object.values(score).sort((a, b) => b.points - a.points).slice(0, 3) }
}

export const samples = {
  'Software intern': `Software Engineering Intern, Summer 2027

What you’ll do
Build features in TypeScript and React, backed by Node.js and PostgreSQL.
Write automated tests and ship through CI/CD.
Work in a cross-functional team on payments used by real customers.

Requirements
Pursuing a bachelor’s degree in computer science, GPA 3.5 or higher.
Experience with SQL, REST APIs and Git.
Solid data structures and algorithms.
Some time with AWS.

Nice to have
Docker, Kubernetes or GraphQL.`,
  'ML intern': `Machine Learning Intern, Summer 2027

What you’ll do
Train and test models in Python with PyTorch and scikit-learn.
Build data pipelines with pandas and SQL.
Share research in clear technical writing.

Requirements
Studying computer science or a related field.
Good grounding in statistics and machine learning.
Experience with LLMs and deep learning.

Preferred
TensorFlow, Spark, GPUs or computer vision.`,
  'Senior engineer': `Senior Backend Engineer, full-time role

Requirements
5+ years of experience building distributed systems.
Expert in Go or Java, Kubernetes and Kafka.
Deep knowledge of AWS, Terraform and PostgreSQL.
Security and concurrency at scale.

Preferred
Master’s degree. Experience with Redis and gRPC.`
}

const mark = { yes: '✓', part: '~', no: '–', ask: '?' }
const groups = [['yes', 'I can show this'], ['part', 'Partly'], ['no', 'Not yet'], ['ask', 'Ask me']]
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e }

export function mount(root, { calm = false, email = '' } = {}) {
  const $ = s => root.querySelector(s), box = $('textarea'), glow = $('.glow'), paper = $('.paper')
  let result, chosen = -1, timer, runs = 0
  const link = i => { const a = el('a', { href: i.href, textContent: i.where }); if (i.href[0] !== '#') { a.target = '_blank'; a.rel = 'noopener' } return a }
  const pick = (id, focus) => {
    const i = result.items.find(x => x.id === id); if (!i) return
    chosen = id; root.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.id == id)); glow.querySelectorAll('mark').forEach(m => m.classList.toggle('on', m.dataset.id == id))
    const card = $('.why'); card.dataset.s = i.status; card.replaceChildren(el('b', { textContent: i.name + (i.optional ? ', nice to have' : '') }), el('p', { textContent: i.answer }), ...(i.href ? [link(i)] : []))
    const seen = card.getBoundingClientRect(); if (focus && (seen.top < 70 || seen.bottom > innerHeight)) card.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' })
    if (focus && !calm) card.animate([{ opacity: .2, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,1.3,.4,1)' })
  }
  const paint = () => { // the highlights sit behind the text box, letter for letter
    const t = box.value, out = []; let at = 0
    for (const [a, b, id] of result.spans) { const i = result.items.find(x => x.id === id), m = el('mark', { textContent: t.slice(a, b) }); m.dataset.id = id; m.dataset.s = i.status; out.push(t.slice(at, a), m); at = b }
    glow.replaceChildren(...out, t.slice(at) + '\n'); glow.scrollTop = box.scrollTop
  }
  const run = (show, name) => {
    result = match(box.value.slice(0, 20000)); const { items, shown, total, open } = result, n = ++runs, words = box.value.trim(); paint()
    const some = items.length > 0; root.classList.toggle('none', !some)
    $('.sum').textContent = some ? total ? `of the ${total} things I found in this post` : 'Nothing required here, but these came up' : !words ? 'Paste a job post and I’ll line it up with my work.' : /^https?:\/\/\S+$/.test(words) ? 'That’s a link. Please paste the text of the post instead.' : 'I couldn’t find any skills in that. Try the requirements part of the post.'
    $('.from').textContent = !some ? '' : name ? 'From a sample post I wrote. Paste a real one over it.' : 'From the post you pasted. It never leaves your browser.'
    const num = $('.num'); num.textContent = some && total ? shown : ''
    $('.note').textContent = !some ? '' : [result.blockers.length ? 'Check first: ' + result.blockers.join(', ') + (result.blockers.length > 1 ? ' don’t match.' : ' doesn’t match.') : '', result.thin ? 'I found few software skills in this post, so it may not be my kind of role.' : ''].filter(Boolean).join(' ')
    $('.bars').replaceChildren(...items.filter(i => !i.optional && !i.choice && i.status !== 'ask').sort((a, b) => 'yes part no'.indexOf(a.status) - 'yes part no'.indexOf(b.status)).map(i => { const s = el('i'); s.dataset.s = i.status; return s }))
    $('.chips').replaceChildren(...groups.flatMap(([s, title]) => { const list = items.filter(i => i.status === s); return list.length ? [el('div', { className: 'grp' }, el('h4', { textContent: title }), el('ul', {}, ...list.map(i => { const b = el('button', { type: 'button', className: 'chip' }, el('span', { textContent: mark[s], ariaHidden: 'true' }), i.name); b.dataset.id = i.id; b.dataset.s = s; if (i.optional || i.choice) b.classList.add('opt'); b.onclick = () => pick(i.id, true); return el('li', {}, b) })))] : [] }))
    $('.first').replaceChildren(...(open.length ? [el('span', { textContent: 'Open first' }), ...open.map(o => el('a', { href: '#' + o.id, textContent: names[o.id] }))] : []))
    if (some) pick((items.find(i => i.status === 'yes' && i.tiles.length) || items.find(i => i.status === 'yes') || items[0]).id); else $('.why').replaceChildren()
    if (!show || calm || !some) return
    paper.animate([{ '--scan': '0%' }, { '--scan': '100%' }], { duration: 900, easing: 'ease-in-out' })
    const pop = (list, step, wait = 0) => list.forEach((e, k) => e.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.06)', offset: .7 }, { opacity: 1, transform: 'none' }], { duration: 380, delay: wait + k * step, fill: 'backwards', easing: 'ease-out' }))
    const marks = [...glow.querySelectorAll('mark')]; marks.forEach((m, k) => m.animate([{ backgroundColor: 'transparent', color: '#fff' }, {}], { duration: 260, delay: 900 * k / marks.length, fill: 'backwards' }))
    pop([...root.querySelectorAll('.chip')], 26, 260); pop([...root.querySelectorAll('.bars i')], 32, 200)
    const t0 = performance.now(), tick = t => { if (n !== runs) return; const k = Math.min(1, Math.max(0, (t - t0) / 900)); if (total) num.textContent = Math.round(shown * k); if (k < 1) requestAnimationFrame(tick) }; tick(t0); setTimeout(() => { if (n === runs && total) num.textContent = shown }, 1000)
  }
  const load = name => { box.value = samples[name]; box.scrollTop = 0; root.querySelectorAll('.pre button').forEach(b => b.setAttribute('aria-pressed', b.textContent === name)); run(true, name) }
  $('.pre').append(...Object.keys(samples).map(n => el('button', { type: 'button', textContent: n, onclick: () => load(n) })))
  $('.new').onclick = () => { box.value = ''; root.querySelectorAll('.pre button').forEach(b => b.setAttribute('aria-pressed', false)); run(false); box.focus() }
  box.oninput = e => { root.querySelectorAll('.pre button').forEach(b => b.setAttribute('aria-pressed', false)); clearTimeout(timer); const pasted = e.inputType === 'insertFromPaste'; result = match(box.value.slice(0, 20000)); paint(); timer = setTimeout(() => run(pasted), pasted ? 0 : 350); if (pasted) box.scrollTop = 0 }
  box.onscroll = () => { glow.scrollTop = box.scrollTop }
  box.onclick = () => { const p = box.selectionStart, s = p === box.selectionEnd && result.spans.find(([a, b]) => a <= p && p <= b); if (s) pick(s[2], true) }
  const summary = () => { const line = s => result.items.filter(i => i.status === s).map(i => i.name).join(', '), full = h => new URL(h, location.href.split('#')[0]).href
    return ['Sandeep Madhavarapu, B.S. Computer Science at George Mason University, class of 2029', result.total ? `Shows ${result.shown} of the ${result.total} things found in the post.` : '', '', result.blockers.length ? 'Doesn’t match: ' + result.blockers.join(', ') + '\n' : '', ...result.items.filter(i => i.status === 'yes').map(i => `${i.name}: ${i.answer} ${full(i.href)}`), '', line('part') && 'Partly: ' + line('part'), line('no') && 'Not yet: ' + line('no'), line('ask') && 'Ask: ' + line('ask'), '', full('./')].filter((x, k, a) => x || a[k - 1]).join('\n') }
  $('.copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(summary()); b.textContent = 'Copied' } catch { b.textContent = 'Couldn’t copy' } setTimeout(() => { b.textContent = 'Copy the summary' }, 1800) }
  $('.mail').onclick = e => { e.currentTarget.href = `mailto:${email}?subject=${encodeURIComponent('A role for you')}&body=${encodeURIComponent('Hi Sandeep,\n\nI matched a job post on your portfolio' + (result.total ? ` and you show ${result.shown} of its ${result.total} requirements.` : '.') + '\n\n')}` }
  load(Object.keys(samples)[0])
  return { run, summary, get result() { return result } }
}
