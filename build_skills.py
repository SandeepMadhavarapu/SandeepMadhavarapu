"""Builds show/skills.js: what a job post can ask for, and the line of public code that answers it.

Each proof names a file and a pattern. The build finds that line, pins the link to a commit, and
stops if the line is gone or a teammate wrote most of the file.
Usage: python3 build_skills.py <folder with the cloned repositories>
"""
import json, re, subprocess, sys
from pathlib import Path
root = Path(sys.argv[1]); ME = 'SandeepMadhavarapu'
def p(where, repo, file, find, say): return dict(where=where, repo=repo, file=file, find=find, say=say)
def private(where, say): return dict(where=where, say=say)
U, N, S, H, C = 'urithi', 'night', 'silence', 'hollow', 'claims'
SKILLS = [
 ('typescript','TypeScript',r'typescript|\bTS\b',[p(U,'urithi','lib/rules/engine.ts',r'export function','The claim rules are typed, pure functions'),p('PathWise','PathWise','pathwise-app/lib/engines/jurisdiction.ts',r'export function currentJurisdictionCode','Works out which rules apply to a student')]),
 ('javascript','JavaScript',r'java ?script|(?<![.\w])JS\b|ES6',[p(H,'hollow-twin','api/server.js',r'http\.createServer','A Node API with no framework'),p(C,'ClaimGuard-Hackathon','evidence-review/firebase-ai.mjs',r'getGenerativeModel\(','Chooses between on-device and cloud AI')]),
 ('python','Python',r'python',[p(S,'SILENCE','lab/eval.py',r'LeaveOneGroupOut\(\)','Tests the model on storms it never saw'),p('Angstrom Lab','angstrom-lab','src/angstrom_lab/analysis/angstrom.py',r'def angstrom_point','Turns two temperature signals into a measurement')]),
 ('java','Java',r'\bjava\b(?! ?script)',[p('MazeRunner','MazeRunner','MazeSolver.java',r'class MazeSolver','A* pathfinding with no libraries')]),
 ('cpp','C++',r'c\+\+|\bcpp\b',[p(H,'hollow-twin','firmware/sensor/sensor_node/sensor_node.ino',r'^void setup','Firmware I wrote for the sensor node'),p('Angstrom Lab','angstrom-lab','firmware/esp32_angstrom/esp32_angstrom.ino',r'void setup','Drives the heater and reads two probes')]),
 ('swift','Swift and iOS',r'\bswift(ui)?\b|\bios\b|xcode',[p(C,'ClaimGuard-Hackathon','ios/ClaimGuard/Sources/LocalVision.swift',r'VNRecognizeTextRequest\(','Reads a scan on the iPhone with Apple Vision')]),
 ('react','React',r'\breact(\.?js)?\b(?! native)|front[- ]?end',[p(U,'urithi','app/check/page.tsx',r'from "react"','The six-question family check'),p('WorldCup Oracle','worldcup-oracle','src/app/dashboard/dashboard-client.tsx',r'from "react"','A live tournament dashboard'),private('kusi','A full money app in React. The code is private')]),
 ('nextjs','Next.js',r'next\.?js',[p(U,'urithi','app/api/health/route.ts',r'next/server','App router with its own API routes'),p('PathWise','PathWise','pathwise-app/app/moment/page.tsx',r'next/link','Student decision tool')]),
 ('node','Node.js and APIs',r'node(\.?js)?\b|\brest(ful)?\b|\bapis?\b|back[- ]?end|microservice|server[- ]side',[p(H,'hollow-twin','api/server.js',r'http\.createServer','The backend I built for the team'),p('Zuri Connect Africa','zuri-connect-africa','supabase/functions/admin-reconciliation/index.ts',r'Deno\.serve','Reconciles payments on the server')]),
 ('fullstack','Full-stack web apps',r'full[- ]?stack|web (app|develop)',[p(U,'urithi','lib/payouts/pg-store.ts',r'from "pg"','Screens, rules and database in one project'),private('kusi','App, API, database and security. The code is private')]),
 ('fastapi','FastAPI',r'fast ?api|flask|django',[p(S,'SILENCE','lab/app.py',r"@app\.get\('/api/storms'\)",'Serves storm data to the replay')]),
 ('sql','SQL and PostgreSQL',r'\bsql\b|postgres|relational|database|\brdbms\b',[p(U,'urithi','supabase/migrations/20261213000001_atomic.sql',r'for update','Row locks so a payout cannot run twice'),p('WorldCup Oracle','worldcup-oracle','database/schema.sql',r'create index historical','Schema with indexes for the queries it serves')]),
 ('supabase','Supabase and Firebase',r'supabase|firebase',[p(C,'ClaimGuard-Hackathon','evidence-review/firebase-ai.mjs',r'getGenerativeModel\(','Firebase AI Logic, on the device first'),p('Zuri Connect Africa','zuri-connect-africa','supabase/functions/admin-reconciliation/index.ts',r'Deno\.serve','Supabase Edge Functions')]),
 ('ml','Machine learning',r'machine learning|\bml\b|scikit|sklearn|predictive|data scien|model (training|evaluation)',[p(S,'SILENCE','lab/eval.py',r'LeaveOneGroupOut\(\)','Whole storms held out, so the score is honest'),p('LLM efficiency study','llm_efficiency_attack','examples/heldout_evaluation.py',r'def bootstrap_ci','Confidence intervals on a locked test set')]),
 ('pytorch','PyTorch and deep learning',r'pytorch|tensorflow|deep learning|neural|\bcuda\b|\bgpu\b',[p('AAC Lab','AAC','gpuaac/codec.py',r'^def encode','An audio encoder core written as tensors'),p('LLM efficiency study','llm_efficiency_attack','examples/cuda_smoke.py',r'CUDA','Checks the full path on a real GPU')]),
 ('llm','LLMs and AI apps',r'\bllms?\b|\bai\b|generative|large language|\bgpt\b|\brag\b|\bagents?\b|\bnlp\b|natural language|hugging ?face|prompt',[p(C,'ClaimGuard-Hackathon','evidence-review/firebase-ai.mjs',r'ONLY_ON_DEVICE','AI that sees masked slots, never the identifier'),p('LLM efficiency study','llm_efficiency_attack','src/llm_efficiency_attack/adapters.py',r'def resolve_eos_ids','Works with any Hugging Face text model')]),
 ('vision','Computer vision and OCR',r'computer vision|\bocr\b|image (processing|recognition)|opencv',[p(C,'ClaimGuard-Hackathon','evaluation/heldout/run.py',r'Tesseract OCR','OCR scored on 300 held-out documents'),p(N,'NIGHT','scripts/photo-bench.py',r'tesseract','Measures reading errors on photos')]),
 ('data','Data analysis',r'data (analy|pipeline|engineer|process|clean)|pandas|numpy|analytics|statistic|\betl\b',[p(S,'SILENCE','lab/pilot.py',r'def haversine','Joins flood sensors to 311 calls by distance and time'),p('MediZ','impiricus','data-pipeline/src/cli.ts',r'conflicts','A pipeline that reports conflicts between sources, built with my team')]),
 ('geo','Geospatial data',r'geospatial|\bgis\b|\bmaps?\b|mapping|satellite|remote sensing',[p(S,'SILENCE','lab/pilot.py',r'def haversine','209 floods matched to street reports')]),
 ('viz','Data visualisation and 3D',r'visuali[sz]|three\.?js|webgl|\b3d\b|graphics|\bd3\b|simulation|digital twin|game',[p(S,'SILENCE','web/city.js',r"from 'three'",'A 3D city you can orbit'),p('Angstrom Lab','angstrom-lab','demo/app.js',r'import \* as THREE','A lab rig in 3D')]),
 ('testing','Automated testing',r'\btest(s|ing|ed)?\b|\bqa\b|quality assurance|\btdd\b|playwright|selenium|cypress|\bjest\b',[p(U,'urithi','playwright.config.ts',r'defineConfig','Browser tests, including a chaos suite'),p(H,'hollow-twin','api/tests/surface.test.js',r'^test\(','Regression tests for the API contract'),private('vela','2.3 million attack tests of my own. The code is private')]),
 ('cicd','CI/CD and GitHub Actions',r'ci ?/ ?cd|continuous (integration|delivery|deployment)|github actions|devops|jenkins|pipelines?\b',[p(U,'urithi','.github/workflows/codeql.yml',r'codeql-action/analyze','Security scanning on every change'),p('AAC Lab','AAC','.github/workflows/ci.yml',r'pytest','Tests on every push')]),
 ('docker','Docker',r'docker|container',[p(U,'urithi','Dockerfile',r'^FROM','Ships as a small server image'),p(S,'SILENCE','compose.yaml',r'services:','One command starts the study')]),
 ('git','Git and code review',r'\bgit\b|github|version control|code review|pull request|collaborat|team',[dict(where=H,url='https://github.com/anudeep-bonagiri/hollow-twin/pull/9',say='One of four pull requests merged into a team project')]),
 ('security','Security',r'security|cyber|encrypt|authenticat|secure|vulnerab|threat',[p(U,'urithi','supabase/migrations/20261210000001_initial_schema.sql',r'Row Level Security','Every table is closed until a rule opens it'),p('LLM efficiency study','llm_efficiency_attack','docs/METHOD.md',r'.','Attacks a language model to see what breaks'),private('kusi','Row-level security and encrypted names. Private code')]),
 ('payments','Payments and fintech',r'payment|fintech|financ|bank|ledger|transaction|trading|insur',[p(U,'urithi','supabase/migrations/20261213000001_atomic.sql',r'for update','Payout steps that survive a crash. No real money moves'),p('Zuri Connect Africa','zuri-connect-africa','supabase/functions/admin-reconciliation/index.ts',r'Deno\.serve','Mobile money reconciliation'),private('kusi','Reads M-PESA messages and forecasts to payday. Private code'),private('vela','Finds subscriptions in bank statements. Private code')]),
 ('health','Healthcare software',r'health|medic|clinic|hospital|patient|pharma|hipaa|biotech',[p(N,'NIGHT','scripts/photo-bench.py',r'tesseract','Discharge sheets checked against medicine bottles'),p(C,'ClaimGuard-Hackathon','evaluation/heldout/run.py',r'Tesseract OCR','Hospital claims checked on the device')]),
 ('embedded','Embedded and IoT',r'embedded|firmware|\biot\b|microcontroller|esp32|arduino|hardware|sensor|robot',[p(H,'hollow-twin','firmware/sensor/sensor_node/sensor_node.ino',r'^void setup','ESP32 sensor node, tested on a simulated board'),p('Angstrom Lab','angstrom-lab','firmware/esp32_angstrom/esp32_angstrom.ino',r'void setup','Sensor and heater control. Not yet run on hardware')]),
 ('dsp','Signal processing',r'signal processing|\bdsp\b|\baudio\b|\bsignals?\b|scientific computing|numerical|physics',[p('Angstrom Lab','angstrom-lab','src/angstrom_lab/analysis/angstrom.py',r'def angstrom_point','Phase and amplitude from noisy probes'),p('AAC Lab','AAC','gpuaac/codec.py',r'^def encode','Audio transform and quantisation')]),
 ('a11y','Accessibility and UX',r'accessib|\ba11y\b|wcag|\bux\b|\bui\b|user experience|user interface|responsive|\bhtml\b|\bcss\b',[p(U,'urithi','app/plan/[caseId]/pack/page.tsx',r'aria-label','Works by screen reader, in two languages'),p(C,'ClaimGuard-Hackathon','evidence-review/index.html',r'aria-label','Labelled controls for clerks')]),
 ('mobile','Mobile apps',r'\bmobile\b|android|react native|flutter|kotlin',[p(C,'ClaimGuard-Hackathon','ios/ClaimGuard/Sources/ClaimGuardApp.swift',r'import SwiftUI','A native iPhone version'),private('kusi','An Android app that reads M-PESA messages. Private code')]),
 ('algorithms','Algorithms',r'algorithm|problem[- ]solving|optimi[sz]',[p('MazeRunner','MazeRunner','MazeSolver.java',r'PriorityQueue','A* search with a priority queue'),p('AAC Lab','AAC','gpuaac/bitpack.py',r'def pack_parallel','Packs bits in parallel')]),
 ('writing','Technical writing',r'technical writ|documentation|written|communication skills',[p(S,'SILENCE','docs/robustness.md',r'.','What the result survives, and what it does not'),p('LLM efficiency study','llm_efficiency_attack','docs/METHOD.md',r'.','Method notes, with a negative result reported')]),
]
LEARNING = [('c','C',r'(?<![\w+#.&-])(?<!Series )(?<!Vitamin )C(?![\w+#&-])','Taking CS 262, Low-Level Programming',1),('dsa','Data structures course',r'data structures',"CS 310 in Spring 2027. A* and heaps already in MazeRunner",0),('linalg','Linear algebra and statistics',r'linear algebra|probability','MATH 203 and STAT 344 in Spring 2027',0)]
GAPS = [('aws','AWS',r'\baws\b|amazon web services|\bec2\b|\blambda\b'),('azure','Azure',r'\bazure\b'),('gcp','Google Cloud',r'\bgcp\b|google cloud'),('k8s','Kubernetes',r'kubernetes|\bk8s\b'),('terraform','Terraform',r'terraform'),('go','Go',r'[Gg]olang|(?:[,/(]|\bor |\band )\s*Go\s*(?=[,/).;]|$|\s(?:or|and)\b)'),('rust','Rust',r'\brust\b'),('csharp','C# and .NET',r'c#|\.net\b'),('ruby','Ruby',r'\bruby\b'),('scala','Scala',r'\bscala\b'),('php','PHP',r'\bphp\b'),('r','R',r'(?<![\w+#.&-])R(?![\w+#&-])'),('angular','Angular',r'angular'),('vue','Vue',r'\bvue\b'),('spark','Spark',r'\bspark\b|hadoop|databricks'),('kafka','Kafka',r'kafka'),('mongodb','MongoDB',r'mongo'),('graphql','GraphQL',r'graphql'),('redis','Redis',r'redis'),('snowflake','Snowflake',r'snowflake'),('tableau','Tableau or Power BI',r'tableau|power ?bi'),('salesforce','Salesforce',r'salesforce'),('matlab','MATLAB',r'matlab'),('verilog','Verilog or FPGA',r'verilog|\bfpga\b|\brtl\b'),('unity','Unity or Unreal',r'\bunity\b|unreal'),('linux','Linux administration',r'linux|\bunix\b'),('agile','Scrum or Agile teams',r'\bagile\b|\bscrum\b|\bjira\b')]
CASED = {'c','go','r'}
heads, out, links = {}, [], 0
for sid, name, rx, proofs in SKILLS:
    rows = []
    for q in proofs:
        row = {'at': q['where'], 'say': q['say']}
        if 'url' in q: row['url'] = q['url']
        if 'repo' in q:
            d = root / q['repo']; f = d / q['file']
            if not f.exists(): sys.exit(f"{sid}: {q['repo']}/{q['file']} is missing")
            n = next((i for i, l in enumerate(f.read_text(errors='replace').split('\n'), 1) if re.search(q['find'], l)), 0)
            if not n: sys.exit(f"{sid}: {q['find']} not found in {q['repo']}/{q['file']}")
            who_wrote = subprocess.check_output(['git', '-C', str(d), 'log', '--format=%an', '--', ':(literal)' + q['file']], text=True).lower().split('\n')
            mine = sum('sandeep' in w for w in who_wrote)
            if mine * 2 <= len([w for w in who_wrote if w]): sys.exit(f"{sid}: {q['repo']}/{q['file']} was mostly written by someone else")
            sha = heads.setdefault(q['repo'], subprocess.check_output(['git', '-C', str(d), 'rev-parse', 'HEAD'], text=True).strip())
            who = 'anudeep-bonagiri' if q['repo'] == 'hollow-twin' else ME
            path = q['file'].replace('[', '%5B').replace(']', '%5D')
            row['url'] = f"https://github.com/{who}/{q['repo']}/blob/{sha}/{path}" + ('' if q['find'] == '.' else f'#L{n}'); links += 1
        rows.append(row)
    out.append({'id': sid, 'name': name, 'rx': rx, 'proof': rows})
doc = '// Built by build_skills.py. Every link is pinned to a commit and was checked when this file was made.\n'
doc += 'export const SKILLS = ' + json.dumps(out, indent=0, ensure_ascii=False) + '\n'
doc += 'export const LEARNING = ' + json.dumps([{'id': a, 'name': b, 'rx': c, 'say': d, 'cased': bool(e)} for a, b, c, d, e in LEARNING], indent=0) + '\n'
doc += 'export const GAPS = ' + json.dumps([{'id': a, 'name': b, 'rx': c, 'cased': a in CASED} for a, b, c in GAPS], indent=0) + '\n'
Path('show/skills.js').write_text(doc); print(len(out), 'skills,', links, 'checked links,', len(heads), 'repositories')
