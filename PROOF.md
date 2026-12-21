# Evidence vault

[Browse by role](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/) · [Compare measurements](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#lab) · [Revision archive](records/README.md) · [Reproduction logs](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/reproduce.yml)

Results below describe the named experiment or deliverable. A workflow badge describes a separate automated check. Open the linked source to inspect its assumptions.

<details>
<summary>01　SILENCE · ML · Research</summary>

**Which NYC floods are missing from 311?** Matched FloodNet events to street flooding reports across 59 storms. Held out whole storms to protect the evaluation.

**Result** — 76 of 209 floods had no report within 500 m during the storm or next 24 hours.

**Scope** — Sensor sites are selective. Adding 311 context had inconclusive value.

Python · Geospatial analysis · Storms / sensor match / inspection ranking

Review the primary sample and change the storm filter in Researcher mode.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/0) · [Source](https://github.com/SandeepMadhavarapu/SILENCE) · [Evidence](https://github.com/SandeepMadhavarapu/SILENCE/blob/HEAD/docs/robustness.md) · [Build history](https://github.com/SandeepMadhavarapu/SILENCE/actions) · [Reproduce](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/0/run)

</details>

<details>
<summary>02　ClaimGuard · AI · Healthcare</summary>

**Check hospital references without exposing identifiers.** Local OCR reads the document. Optional inference sees masked slots and a reviewer handles uncertain results.

**Result** — 109 correct suggestions from 170 target documents. All 130 required holds were respected.

**Scope** — Synthetic 300-document evaluation. Other sets produced errors.

Web · iOS · Firebase AI Logic · Local OCR / masked layout / review

Compare both on-device models on the same 50 pages in Researcher mode.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/1) · [Source](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) · [Evidence](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/tree/HEAD/evaluation/heldout) · [Build history](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/actions) · [Reproduce](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/1/run)

</details>

<details>
<summary>03　Urithi · SWE · Fintech</summary>

**Prepare an inheritance visit from a phone.** Six bilingual answers produce a checklist and printable letters. Balance bands avoid collecting exact amounts.

**Result** — The simulation sends contested cases to review.

**Scope** — English and Kiswahili prototype. No funds move and no operator affiliation is implied.

Next.js · TypeScript · PostgreSQL · Family answers / balance rules / visit pack

Try an objection with both reviewers selected.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/2) · [Source](https://github.com/SandeepMadhavarapu/urithi) · [Evidence](https://github.com/SandeepMadhavarapu/urithi/blob/HEAD/README.md#test-it) · [Build history](https://github.com/SandeepMadhavarapu/urithi/actions) · [Reproduce](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/2/run)

</details>

<details>
<summary>04　PathWise · SWE · Rules</summary>

**What changes when one student fact changes?** A shared timeline feeds dated rule packs. Missing evidence preserves an unresolved decision.

**Result** — 11 rule engines. The verification table records 456 assertions across six suites.

**Scope** — Coverage varies by jurisdiction. An educational prototype.

TypeScript · Next.js · Timeline / dated rules / cited decisions

Remove evidence or a supported jurisdiction in the playground.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/3) · [Source](https://github.com/SandeepMadhavarapu/PathWise) · [Evidence](https://github.com/SandeepMadhavarapu/PathWise/blob/HEAD/README.md#verification) · [Build history](https://github.com/SandeepMadhavarapu/PathWise/actions) · [Reproduce](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/3/run)

</details>

<details>
<summary>05　Angstrom Lab · Research · Systems</summary>

**Measure thermal diffusivity from two signals.** A digital lock-in extracts amplitude and phase at six frequencies. A model accounts for reflections from a finite rod.

**Result** — One simulated aluminium sweep recovered the known value to within 0.02%.

**Scope** — Simulation result. Hardware accuracy requires a physical experiment.

Python · Signal processing · ESP32 · Heater / two probes / diffusivity fit

Compare the raw trace with the frequency-response plot in Results.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/4) · [Source](https://github.com/SandeepMadhavarapu/angstrom-lab) · [Evidence](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/HEAD/README.md#results) · [Build history](https://github.com/SandeepMadhavarapu/angstrom-lab/actions)

</details>

<details>
<summary>06　AAC Lab · Systems · Research</summary>

**Which audio encoding stages benefit from parallel work?** Batch the transform and trial gains while preserving the sequential bit reservoir.

**Result** — On a two-thread CPU batch of 80 seconds of stereo audio, trial quantization took 4.1 s versus 143 ms for MDCT.

**Scope** — CPU timings only. This is an AAC-style experimental core, not a conforming codec.

PyTorch · DSP · Audio / transform / trial gains

Run python -m pytest -q and python bench.py --streams 16 --seconds 5 after setup.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/5) · [Source](https://github.com/SandeepMadhavarapu/AAC) · [Evidence](https://github.com/SandeepMadhavarapu/AAC/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/AAC/actions)

</details>

<details>
<summary>07　WorldCup Oracle · ML · SWE</summary>

**How does uncertainty travel through a tournament?** Team strength informs a goal model. Simulated results go through tournament rules and knockout paths.

**Result** — The calibration view separates predictions from resolved match outcomes.

**Scope** — A model estimate has uncertainty. Check the data mode before interpreting results.

TypeScript · Elo · Poisson · Ratings / score probabilities / tournament

Use the calibration page and compare predicted probabilities with resolved results.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/6) · [Source](https://github.com/SandeepMadhavarapu/worldcup-oracle) · [Evidence](https://github.com/SandeepMadhavarapu/worldcup-oracle/blob/HEAD/docs/model-notes.md) · [Build history](https://github.com/SandeepMadhavarapu/worldcup-oracle/actions)

</details>

<details>
<summary>08　HELIOS · Systems · Research</summary>

**Screen candidate designs for energy through the lunar night.** The experimental worker compares candidate configurations. The supervisor records requirements and constraints.

**Result** — The worker test specifies 48 distinct candidates.

**Scope** — Independent software study. Open requirements remain unverified. No NASA affiliation or flight qualification.

Python · Thermal modeling · Candidate / thermal screen / requirements

Inspect r5_requirements.json and run python -m unittest test_r5_worker test_r5_supervisor with project dependencies.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/7) · [Source](https://github.com/SandeepMadhavarapu/NASA_BUILD) · [Evidence](https://github.com/SandeepMadhavarapu/NASA_BUILD/blob/HEAD/r5_requirements.json) · [Build history](https://github.com/SandeepMadhavarapu/NASA_BUILD/actions)

</details>

<details>
<summary>09　MediZ · SWE · Frontend</summary>

**Connect a clinician workspace to a readable patient guide.** Separate views let a clinician assemble educational content and a patient open the shared guide.

**Result** — Two audience-specific interfaces share one project.

**Scope** — Demo only. Use fictional data.

Mobile web · React · Clinician / guide link / reader

Compare the patient view and clinician workspace linked in the README.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/8) · [Source](https://github.com/SandeepMadhavarapu/impiricus) · [Evidence](https://github.com/SandeepMadhavarapu/impiricus/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/impiricus/actions)

</details>

<details>
<summary>10　TriAgent Radar · SWE · Frontend</summary>

**Follow internship, hackathon and student updates in one place.** Group opportunities by topic and keep the original source available for verification.

**Result** — One dashboard brings together jobs, events and policy updates.

**Scope** — Private implementation. Listings and deadlines can change. Verify the original posting.

TypeScript · Next.js · Sources / categories / original listing

Switch categories and compare a listing with its original source.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/9) · [Public case study](RADAR.md)

</details>

<details>
<summary>11　Immigrant Hall of Honor · SWE · Frontend</summary>

**Turn historical research into publishable profiles.** The ChallengeX project pairs source research with individual WordPress handover material and integrity checks.

**Result** — Ten inductee profiles prepared for handover.

**Scope** — Handover materials demonstrate the deliverable. Publication is a separate step.

WordPress · Node.js · Sources / content review / handover

Inspect handover/ and run node qa/integrity.mjs .

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/10) · [Source](https://github.com/SandeepMadhavarapu/ihh-proof-of-arrival) · [Evidence](https://github.com/SandeepMadhavarapu/ihh-proof-of-arrival/tree/HEAD/handover) · [Build history](https://github.com/SandeepMadhavarapu/ihh-proof-of-arrival/actions)

</details>

<details>
<summary>12　Zuri Connect Africa · SWE · Systems</summary>

**Model a mobile-money transaction from request to receipt.** Server-side payment decisions and ledger records separate the interface from transaction state.

**Result** — The repository documents the payment flow and server responsibilities.

**Scope** — Treat this as a prototype. Use synthetic data.

React · Supabase · Request / server decision / ledger

Follow the repository setup and inspect the documented payment flow.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/11) · [Source](https://github.com/SandeepMadhavarapu/zuri-connect-africa) · [Evidence](https://github.com/SandeepMadhavarapu/zuri-connect-africa/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/zuri-connect-africa/actions)

</details>

<details>
<summary>13　Meridian · Frontend · Creative</summary>

**Explore one house through scroll.** One canvas drives the architectural sequence without a 3D library.

**Result** — The project includes a scroll audit and smoke test.

**Scope** — Concept study. Rendering depends on the device.

Canvas · JavaScript · Scroll / camera / house

Open index.html and run node tools/scroll-audit.js after setup.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/12) · [Source](https://github.com/SandeepMadhavarapu/demo-website) · [Evidence](https://github.com/SandeepMadhavarapu/demo-website/blob/HEAD/index.html) · [Build history](https://github.com/SandeepMadhavarapu/demo-website/actions)

</details>

<details>
<summary>14　Kinetic Imaging Lab · Frontend · Creative</summary>

**Design a research site that explains imaging work.** A static concept connects example programs, people and publications.

**Result** — An interactive single-page research lab design.

**Scope** — Fictional lab. Example citations and research are illustrative.

HTML · CSS · JavaScript · Programs / people / example papers

Open index.html and follow a sample publication.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/13) · [Source](https://github.com/SandeepMadhavarapu/kinetic-lab) · [Evidence](https://github.com/SandeepMadhavarapu/kinetic-lab/blob/HEAD/index.html) · [Build history](https://github.com/SandeepMadhavarapu/kinetic-lab/actions)

</details>

<details>
<summary>15　MazeRunner · Systems · Algorithms</summary>

**Find a path through a generated maze.** Iterative DFS carves a perfect maze. A-star searches for a route.

**Result** — A terminal visualization runs in pure Java.

**Scope** — A perfect maze has one solution. Search costs depend on the maze.

Java · ANSI · Depth-first generation / A-star / path

Run javac *.java and java Main from the source directory.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/14) · [Source](https://github.com/SandeepMadhavarapu/MazeRunner) · [Evidence](https://github.com/SandeepMadhavarapu/MazeRunner/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/MazeRunner/actions)

</details>

<details>
<summary>16　VerifyTech · Creative · SWE</summary>

**Move a news idea through an animation pipeline.** Story preparation and fact checks precede human review.

**Result** — An approval step separates generation from publishing.

**Scope** — Review sources and permissions before publishing.

Python · Media automation · Story / fact check / human review

Read the local workflow and review a story offline.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/15) · [Source](https://github.com/SandeepMadhavarapu/TechVideos) · [Evidence](https://github.com/SandeepMadhavarapu/TechVideos/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/TechVideos/actions)

</details>

<details>
<summary>17　Library Management · SWE · Foundations</summary>

**Organize lending operations with objects.** Separate catalog data and borrower behavior into focused responsibilities.

**Result** — The README includes example usage.

**Scope** — Learning project.

Object-oriented programming · Catalog / borrower / loan

Follow the example usage in the README.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/16) · [Source](https://github.com/SandeepMadhavarapu/library-management-system-) · [Evidence](https://github.com/SandeepMadhavarapu/library-management-system-/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/library-management-system-/actions)

</details>

<details>
<summary>18　Python Projects · SWE · Foundations</summary>

**Practice algorithms with small utilities.** A collection of independent exercises keeps each example easy to inspect.

**Result** — Includes project descriptions and usage.

**Scope** — Learning collection.

Python · Input / algorithm / result

Choose a utility from the README and reproduce its example.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/17) · [Source](https://github.com/SandeepMadhavarapu/Python-Projects) · [Evidence](https://github.com/SandeepMadhavarapu/Python-Projects/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/Python-Projects/actions)

</details>

<details>
<summary>19　Earlier portfolio · Frontend · Creative</summary>

**Explore an earlier interaction design.** A clock dial uses time and palette changes as interface controls.

**Result** — Three visual treatments show design iteration.

**Scope** — Archived design generation. See the current portfolio for current work.

HTML · CSS · JavaScript · Dial / time / palette

Open the introduction locally.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/18) · [Source](https://github.com/SandeepMadhavarapu/-Sandeep-madhavarapu-portfolio) · [Evidence](https://github.com/SandeepMadhavarapu/-Sandeep-madhavarapu-portfolio/blob/HEAD/index.html) · [Build history](https://github.com/SandeepMadhavarapu/-Sandeep-madhavarapu-portfolio/actions)

</details>

<details>
<summary>20　LLM efficiency study · ML · Research</summary>

**Study computational resource use in language models.** The research repository documents experimental assumptions and evaluation scope.

**Result** — A documented research setup with automated checks.

**Scope** — Restricted to responsible research and controlled environments.

Python · ML · Research question / evaluation / limits

Read the scope and limitations before interpreting results.

[Project highlight](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/19) · [Source](https://github.com/SandeepMadhavarapu/llm_efficiency_attack) · [Evidence](https://github.com/SandeepMadhavarapu/llm_efficiency_attack/blob/HEAD/README.md) · [Build history](https://github.com/SandeepMadhavarapu/llm_efficiency_attack/actions)

</details>