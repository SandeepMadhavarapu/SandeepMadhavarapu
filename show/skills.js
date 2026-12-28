// Built by build_skills.py. Every link is pinned to a commit and was checked when this file was made.
export const SKILLS = [
{
"id": "typescript",
"name": "TypeScript",
"rx": "typescript|\\bTS\\b",
"proof": [
{
"at": "urithi",
"say": "The claim rules are typed, pure functions",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/lib/rules/engine.ts#L19"
},
{
"at": "PathWise",
"say": "Works out which rules apply to a student",
"url": "https://github.com/SandeepMadhavarapu/PathWise/blob/ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5/pathwise-app/lib/engines/jurisdiction.ts#L83"
}
]
},
{
"id": "javascript",
"name": "JavaScript",
"rx": "java ?script|(?<![.\\w])JS\\b|ES6",
"proof": [
{
"at": "hollow",
"say": "A Node API with no framework",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/blob/932195c1d2bccd0cf835e2d371767f5f82baf3e7/api/server.js#L418"
},
{
"at": "claims",
"say": "Chooses between on-device and cloud AI",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evidence-review/firebase-ai.mjs#L54"
}
]
},
{
"id": "python",
"name": "Python",
"rx": "python",
"proof": [
{
"at": "silence",
"say": "Tests the model on storms it never saw",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/lab/eval.py#L14"
},
{
"at": "Angstrom Lab",
"say": "Turns two temperature signals into a measurement",
"url": "https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/src/angstrom_lab/analysis/angstrom.py#L74"
}
]
},
{
"id": "java",
"name": "Java",
"rx": "\\bjava\\b(?! ?script)",
"proof": [
{
"at": "MazeRunner",
"say": "A* pathfinding with no libraries",
"url": "https://github.com/SandeepMadhavarapu/MazeRunner/blob/bd4dbc8f45eddfae9c27efcb6a5fd215f6860176/MazeSolver.java#L24"
}
]
},
{
"id": "cpp",
"name": "C++",
"rx": "c\\+\\+|\\bcpp\\b",
"proof": [
{
"at": "hollow",
"say": "Firmware I wrote for the sensor node",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/blob/932195c1d2bccd0cf835e2d371767f5f82baf3e7/firmware/sensor/sensor_node/sensor_node.ino#L415"
},
{
"at": "Angstrom Lab",
"say": "Drives the heater and reads two probes",
"url": "https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/firmware/esp32_angstrom/esp32_angstrom.ino#L67"
}
]
},
{
"id": "swift",
"name": "Swift and iOS",
"rx": "\\bswift(ui)?\\b|\\bios\\b|xcode",
"proof": [
{
"at": "claims",
"say": "Reads a scan on the iPhone with Apple Vision",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/ios/ClaimGuard/Sources/LocalVision.swift#L21"
}
]
},
{
"id": "react",
"name": "React",
"rx": "\\breact(\\.?js)?\\b(?! native)|front[- ]?end",
"proof": [
{
"at": "urithi",
"say": "The six-question family check",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/app/check/page.tsx#L3"
},
{
"at": "WorldCup Oracle",
"say": "A live tournament dashboard",
"url": "https://github.com/SandeepMadhavarapu/worldcup-oracle/blob/6998a7d43c7e1acfdab802c3f5e20197c70a1fae/src/app/dashboard/dashboard-client.tsx#L3"
},
{
"at": "kusi",
"say": "A full money app in React. The code is private"
}
]
},
{
"id": "nextjs",
"name": "Next.js",
"rx": "next\\.?js",
"proof": [
{
"at": "urithi",
"say": "App router with its own API routes",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/app/api/health/route.ts#L1"
},
{
"at": "PathWise",
"say": "Student decision tool",
"url": "https://github.com/SandeepMadhavarapu/PathWise/blob/ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5/pathwise-app/app/moment/page.tsx#L3"
}
]
},
{
"id": "node",
"name": "Node.js and APIs",
"rx": "node(\\.?js)?\\b|\\brest(ful)?\\b|\\bapis?\\b|back[- ]?end|microservice|server[- ]side",
"proof": [
{
"at": "hollow",
"say": "The backend I built for the team",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/blob/932195c1d2bccd0cf835e2d371767f5f82baf3e7/api/server.js#L418"
},
{
"at": "Zuri Connect Africa",
"say": "Reconciles payments on the server",
"url": "https://github.com/SandeepMadhavarapu/zuri-connect-africa/blob/cf65544c72fe159b7aa42cd99dfaf919cdcf2115/supabase/functions/admin-reconciliation/index.ts#L23"
}
]
},
{
"id": "fullstack",
"name": "Full-stack web apps",
"rx": "full[- ]?stack|web (app|develop)",
"proof": [
{
"at": "urithi",
"say": "Screens, rules and database in one project",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/lib/payouts/pg-store.ts#L12"
},
{
"at": "kusi",
"say": "App, API, database and security. The code is private"
}
]
},
{
"id": "fastapi",
"name": "FastAPI",
"rx": "fast ?api|flask|django",
"proof": [
{
"at": "silence",
"say": "Serves storm data to the replay",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/lab/app.py#L18"
}
]
},
{
"id": "sql",
"name": "SQL and PostgreSQL",
"rx": "\\bsql\\b|postgres|relational|database|\\brdbms\\b",
"proof": [
{
"at": "urithi",
"say": "Row locks so a payout cannot run twice",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/supabase/migrations/20261213000001_atomic.sql#L9"
},
{
"at": "WorldCup Oracle",
"say": "Schema with indexes for the queries it serves",
"url": "https://github.com/SandeepMadhavarapu/worldcup-oracle/blob/6998a7d43c7e1acfdab802c3f5e20197c70a1fae/database/schema.sql#L181"
}
]
},
{
"id": "supabase",
"name": "Supabase and Firebase",
"rx": "supabase|firebase",
"proof": [
{
"at": "claims",
"say": "Firebase AI Logic, on the device first",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evidence-review/firebase-ai.mjs#L54"
},
{
"at": "Zuri Connect Africa",
"say": "Supabase Edge Functions",
"url": "https://github.com/SandeepMadhavarapu/zuri-connect-africa/blob/cf65544c72fe159b7aa42cd99dfaf919cdcf2115/supabase/functions/admin-reconciliation/index.ts#L23"
}
]
},
{
"id": "ml",
"name": "Machine learning",
"rx": "machine learning|\\bml\\b|scikit|sklearn|predictive|data scien|model (training|evaluation)",
"proof": [
{
"at": "silence",
"say": "Whole storms held out, so the score is honest",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/lab/eval.py#L14"
},
{
"at": "LLM efficiency study",
"say": "Confidence intervals on a locked test set",
"url": "https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/330882541072ac63a188edb6c98b33369e7a2959/examples/heldout_evaluation.py#L74"
}
]
},
{
"id": "pytorch",
"name": "PyTorch and deep learning",
"rx": "pytorch|tensorflow|deep learning|neural|\\bcuda\\b|\\bgpu\\b",
"proof": [
{
"at": "AAC Lab",
"say": "An audio encoder core written as tensors",
"url": "https://github.com/SandeepMadhavarapu/AAC/blob/62286b23d3b09605385121417fb5bf98267b0514/gpuaac/codec.py#L7"
},
{
"at": "LLM efficiency study",
"say": "Checks the full path on a real GPU",
"url": "https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/330882541072ac63a188edb6c98b33369e7a2959/examples/cuda_smoke.py#L1"
}
]
},
{
"id": "llm",
"name": "LLMs and AI apps",
"rx": "\\bllms?\\b|\\bai\\b|generative|large language|\\bgpt\\b|\\brag\\b|\\bagents?\\b|\\bnlp\\b|natural language|hugging ?face|prompt",
"proof": [
{
"at": "claims",
"say": "AI that sees masked slots, never the identifier",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evidence-review/firebase-ai.mjs#L63"
},
{
"at": "LLM efficiency study",
"say": "Works with any Hugging Face text model",
"url": "https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/330882541072ac63a188edb6c98b33369e7a2959/src/llm_efficiency_attack/adapters.py#L38"
}
]
},
{
"id": "vision",
"name": "Computer vision and OCR",
"rx": "computer vision|\\bocr\\b|image (processing|recognition)|opencv",
"proof": [
{
"at": "claims",
"say": "OCR scored on 300 held-out documents",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evaluation/heldout/run.py#L4"
},
{
"at": "night",
"say": "Measures reading errors on photos",
"url": "https://github.com/SandeepMadhavarapu/NIGHT/blob/2685f35f2043e971d562f81fbfb87ad3dc3e32b4/scripts/photo-bench.py#L18"
}
]
},
{
"id": "data",
"name": "Data analysis",
"rx": "data (analy|pipeline|engineer|process|clean)|pandas|numpy|analytics|statistic|\\betl\\b",
"proof": [
{
"at": "silence",
"say": "Joins flood sensors to 311 calls by distance and time",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/lab/pilot.py#L36"
},
{
"at": "MediZ",
"say": "A pipeline that reports conflicts between sources, built with my team",
"url": "https://github.com/SandeepMadhavarapu/impiricus/blob/c915e7e11ee2326831e0da719abe327cd8522039/data-pipeline/src/cli.ts#L122"
}
]
},
{
"id": "geo",
"name": "Geospatial data",
"rx": "geospatial|\\bgis\\b|\\bmaps?\\b|mapping|satellite|remote sensing",
"proof": [
{
"at": "silence",
"say": "209 floods matched to street reports",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/lab/pilot.py#L36"
}
]
},
{
"id": "viz",
"name": "Data visualisation and 3D",
"rx": "visuali[sz]|three\\.?js|webgl|\\b3d\\b|graphics|\\bd3\\b|simulation|digital twin|game",
"proof": [
{
"at": "silence",
"say": "A 3D city you can orbit",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/web/city.js#L1"
},
{
"at": "Angstrom Lab",
"say": "A lab rig in 3D",
"url": "https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/demo/app.js#L1"
}
]
},
{
"id": "testing",
"name": "Automated testing",
"rx": "\\btest(s|ing|ed)?\\b|\\bqa\\b|quality assurance|\\btdd\\b|playwright|selenium|cypress|\\bjest\\b",
"proof": [
{
"at": "urithi",
"say": "Browser tests, including a chaos suite",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/playwright.config.ts#L1"
},
{
"at": "hollow",
"say": "Regression tests for the API contract",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/blob/932195c1d2bccd0cf835e2d371767f5f82baf3e7/api/tests/surface.test.js#L19"
},
{
"at": "vela",
"say": "2.3 million attack tests of my own. The code is private"
}
]
},
{
"id": "cicd",
"name": "CI/CD and GitHub Actions",
"rx": "ci ?/ ?cd|continuous (integration|delivery|deployment)|github actions|devops|jenkins|pipelines?\\b",
"proof": [
{
"at": "urithi",
"say": "Security scanning on every change",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/.github/workflows/codeql.yml#L25"
},
{
"at": "AAC Lab",
"say": "Tests on every push",
"url": "https://github.com/SandeepMadhavarapu/AAC/blob/62286b23d3b09605385121417fb5bf98267b0514/.github/workflows/ci.yml#L20"
}
]
},
{
"id": "docker",
"name": "Docker",
"rx": "docker|container",
"proof": [
{
"at": "urithi",
"say": "Ships as a small server image",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/Dockerfile#L6"
},
{
"at": "silence",
"say": "One command starts the study",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/compose.yaml#L2"
}
]
},
{
"id": "git",
"name": "Git and code review",
"rx": "\\bgit\\b|github|version control|code review|pull request|collaborat|team",
"proof": [
{
"at": "hollow",
"say": "One of four pull requests merged into a team project",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/pull/9"
}
]
},
{
"id": "security",
"name": "Security",
"rx": "security|cyber|encrypt|authenticat|secure|vulnerab|threat",
"proof": [
{
"at": "urithi",
"say": "Every table is closed until a rule opens it",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/supabase/migrations/20261210000001_initial_schema.sql#L118"
},
{
"at": "LLM efficiency study",
"say": "Attacks a language model to see what breaks",
"url": "https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/330882541072ac63a188edb6c98b33369e7a2959/docs/METHOD.md"
},
{
"at": "kusi",
"say": "Row-level security and encrypted names. Private code"
}
]
},
{
"id": "payments",
"name": "Payments and fintech",
"rx": "payment|fintech|financ|bank|ledger|transaction|trading|insur",
"proof": [
{
"at": "urithi",
"say": "Payout steps that survive a crash. No real money moves",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/supabase/migrations/20261213000001_atomic.sql#L9"
},
{
"at": "Zuri Connect Africa",
"say": "Mobile money reconciliation",
"url": "https://github.com/SandeepMadhavarapu/zuri-connect-africa/blob/cf65544c72fe159b7aa42cd99dfaf919cdcf2115/supabase/functions/admin-reconciliation/index.ts#L23"
},
{
"at": "kusi",
"say": "Reads M-PESA messages and forecasts to payday. Private code"
},
{
"at": "vela",
"say": "Finds subscriptions in bank statements. Private code"
}
]
},
{
"id": "health",
"name": "Healthcare software",
"rx": "health|medic|clinic|hospital|patient|pharma|hipaa|biotech",
"proof": [
{
"at": "night",
"say": "Discharge sheets checked against medicine bottles",
"url": "https://github.com/SandeepMadhavarapu/NIGHT/blob/2685f35f2043e971d562f81fbfb87ad3dc3e32b4/scripts/photo-bench.py#L18"
},
{
"at": "claims",
"say": "Hospital claims checked on the device",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evaluation/heldout/run.py#L4"
}
]
},
{
"id": "embedded",
"name": "Embedded and IoT",
"rx": "embedded|firmware|\\biot\\b|microcontroller|esp32|arduino|hardware|sensor|robot",
"proof": [
{
"at": "hollow",
"say": "ESP32 sensor node, tested on a simulated board",
"url": "https://github.com/anudeep-bonagiri/hollow-twin/blob/932195c1d2bccd0cf835e2d371767f5f82baf3e7/firmware/sensor/sensor_node/sensor_node.ino#L415"
},
{
"at": "Angstrom Lab",
"say": "Sensor and heater control. Not yet run on hardware",
"url": "https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/firmware/esp32_angstrom/esp32_angstrom.ino#L67"
}
]
},
{
"id": "dsp",
"name": "Signal processing",
"rx": "signal processing|\\bdsp\\b|\\baudio\\b|\\bsignals?\\b|scientific computing|numerical|physics",
"proof": [
{
"at": "Angstrom Lab",
"say": "Phase and amplitude from noisy probes",
"url": "https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/src/angstrom_lab/analysis/angstrom.py#L74"
},
{
"at": "AAC Lab",
"say": "Audio transform and quantisation",
"url": "https://github.com/SandeepMadhavarapu/AAC/blob/62286b23d3b09605385121417fb5bf98267b0514/gpuaac/codec.py#L7"
}
]
},
{
"id": "a11y",
"name": "Accessibility and UX",
"rx": "accessib|\\ba11y\\b|wcag|\\bux\\b|\\bui\\b|user experience|user interface|responsive|\\bhtml\\b|\\bcss\\b",
"proof": [
{
"at": "urithi",
"say": "Works by screen reader, in two languages",
"url": "https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/app/plan/%5BcaseId%5D/pack/page.tsx#L17"
},
{
"at": "claims",
"say": "Labelled controls for clerks",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/evidence-review/index.html#L16"
}
]
},
{
"id": "mobile",
"name": "Mobile apps",
"rx": "\\bmobile\\b|android|react native|flutter|kotlin",
"proof": [
{
"at": "claims",
"say": "A native iPhone version",
"url": "https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/211e702ea15306ed771a17fc8ac268bfbf72b74c/ios/ClaimGuard/Sources/ClaimGuardApp.swift#L1"
},
{
"at": "kusi",
"say": "An Android app that reads M-PESA messages. Private code"
}
]
},
{
"id": "algorithms",
"name": "Algorithms",
"rx": "algorithm|problem[- ]solving|optimi[sz]",
"proof": [
{
"at": "MazeRunner",
"say": "A* search with a priority queue",
"url": "https://github.com/SandeepMadhavarapu/MazeRunner/blob/bd4dbc8f45eddfae9c27efcb6a5fd215f6860176/MazeSolver.java#L4"
},
{
"at": "AAC Lab",
"say": "Packs bits in parallel",
"url": "https://github.com/SandeepMadhavarapu/AAC/blob/62286b23d3b09605385121417fb5bf98267b0514/gpuaac/bitpack.py#L22"
}
]
},
{
"id": "writing",
"name": "Technical writing",
"rx": "technical writ|documentation|written|communication skills",
"proof": [
{
"at": "silence",
"say": "What the result survives, and what it does not",
"url": "https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/docs/robustness.md"
},
{
"at": "LLM efficiency study",
"say": "Method notes, with a negative result reported",
"url": "https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/330882541072ac63a188edb6c98b33369e7a2959/docs/METHOD.md"
}
]
}
]
export const LEARNING = [
{
"id": "c",
"name": "C",
"rx": "(?<![\\w+#.&-])(?<!Series )(?<!Vitamin )C(?![\\w+#&-])",
"say": "Taking CS 262, Low-Level Programming",
"cased": true
},
{
"id": "dsa",
"name": "Data structures course",
"rx": "data structures",
"say": "CS 310 in Spring 2027. A* and heaps already in MazeRunner",
"cased": false
},
{
"id": "linalg",
"name": "Linear algebra and statistics",
"rx": "linear algebra|probability",
"say": "MATH 203 and STAT 344 in Spring 2027",
"cased": false
}
]
export const GAPS = [
{
"id": "aws",
"name": "AWS",
"rx": "\\baws\\b|amazon web services|\\bec2\\b|\\blambda\\b",
"cased": false
},
{
"id": "azure",
"name": "Azure",
"rx": "\\bazure\\b",
"cased": false
},
{
"id": "gcp",
"name": "Google Cloud",
"rx": "\\bgcp\\b|google cloud",
"cased": false
},
{
"id": "k8s",
"name": "Kubernetes",
"rx": "kubernetes|\\bk8s\\b",
"cased": false
},
{
"id": "terraform",
"name": "Terraform",
"rx": "terraform",
"cased": false
},
{
"id": "go",
"name": "Go",
"rx": "[Gg]olang|(?:[,/(]|\\bor |\\band )\\s*Go\\s*(?=[,/).;]|$|\\s(?:or|and)\\b)",
"cased": true
},
{
"id": "rust",
"name": "Rust",
"rx": "\\brust\\b",
"cased": false
},
{
"id": "csharp",
"name": "C# and .NET",
"rx": "c#|\\.net\\b",
"cased": false
},
{
"id": "ruby",
"name": "Ruby",
"rx": "\\bruby\\b",
"cased": false
},
{
"id": "scala",
"name": "Scala",
"rx": "\\bscala\\b",
"cased": false
},
{
"id": "php",
"name": "PHP",
"rx": "\\bphp\\b",
"cased": false
},
{
"id": "r",
"name": "R",
"rx": "(?<![\\w+#.&-])R(?![\\w+#&-])",
"cased": true
},
{
"id": "angular",
"name": "Angular",
"rx": "angular",
"cased": false
},
{
"id": "vue",
"name": "Vue",
"rx": "\\bvue\\b",
"cased": false
},
{
"id": "spark",
"name": "Spark",
"rx": "\\bspark\\b|hadoop|databricks",
"cased": false
},
{
"id": "kafka",
"name": "Kafka",
"rx": "kafka",
"cased": false
},
{
"id": "mongodb",
"name": "MongoDB",
"rx": "mongo",
"cased": false
},
{
"id": "graphql",
"name": "GraphQL",
"rx": "graphql",
"cased": false
},
{
"id": "redis",
"name": "Redis",
"rx": "redis",
"cased": false
},
{
"id": "snowflake",
"name": "Snowflake",
"rx": "snowflake",
"cased": false
},
{
"id": "tableau",
"name": "Tableau or Power BI",
"rx": "tableau|power ?bi",
"cased": false
},
{
"id": "salesforce",
"name": "Salesforce",
"rx": "salesforce",
"cased": false
},
{
"id": "matlab",
"name": "MATLAB",
"rx": "matlab",
"cased": false
},
{
"id": "verilog",
"name": "Verilog or FPGA",
"rx": "verilog|\\bfpga\\b|\\brtl\\b",
"cased": false
},
{
"id": "unity",
"name": "Unity or Unreal",
"rx": "\\bunity\\b|unreal",
"cased": false
},
{
"id": "linux",
"name": "Linux administration",
"rx": "linux|\\bunix\\b",
"cased": false
},
{
"id": "agile",
"name": "Scrum or Agile teams",
"rx": "\\bagile\\b|\\bscrum\\b|\\bjira\\b",
"cased": false
}
]
