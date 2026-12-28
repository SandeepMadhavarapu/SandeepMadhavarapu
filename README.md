![Sandeep Madhavarapu · Software engineering and applied ML](field/identity.gif)

**Computer Science at George Mason University · 2029**  
Seeking Summer 2027 software engineering and applied ML internships.

I build software that helps people make decisions with incomplete information. My work ranges from mapping NYC floods to reviewing documents on a phone.

[**Résumé**](show/Sandeep-Madhavarapu-Resume.pdf)　 [Engineering passport](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/passport/)　 [Portfolio](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/)　 [LinkedIn](https://www.linkedin.com/in/sandeep-madhavarapu/)

**Hollow Twin · Four merged contributions**  
[Backend API](https://github.com/anudeep-bonagiri/hollow-twin/pull/1) · [Clock and sensor validation](https://github.com/anudeep-bonagiri/hollow-twin/pull/6) · [ESP32 firmware](https://github.com/anudeep-bonagiri/hollow-twin/pull/8) · [Watch polling fix](https://github.com/anudeep-bonagiri/hollow-twin/pull/9)

Before the first check-in, the watch polled every 2.5 seconds and got a 404. I updated the API to return an empty list (`200 []`) for a valid group with no readings. Missing input still returns `400`. I added three regression tests.

[**Break my project**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/lab/) · Try six simulated failure scenarios or [explore thermal waves](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/lab/#angstrom-lab).

## Seven letters, seven projects

<a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="field/name-dark.webp">
  <img width="100%" alt="The name SANDEEP, with a film of a different project playing inside each letter" src="field/name.webp"></picture></a>

[**Fly through the name**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html). Every letter is a window onto a project. Hiring? [Paste your job post](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html#match) and it shows the code that fits.

<table>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html#kusi"><img width="100%" src="field/kusi.webp" alt="Kusi drawing a month of bills as falling ground"><br><strong>Kusi</strong></a><br><sub>A money app for Kenya that shows the month before it happens</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/reel.html#vela"><img width="100%" src="field/vela.webp" alt="Vela showing every charge as a boat at sea"><br><strong>Vela</strong></a><br><sub>Finds forgotten subscriptions and helps cancel them</sub></td>
</tr>
</table>

## Selected work

[Watch the 80-second film](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#film) · [Skip to 11 more projects ↓](#more-work)

### SILENCE · Mapping unreported floods

Across 59 New York City storms, **76 of 209** sensor-detected floods had no matching 311 report within 500 meters during the storm or the following 24 hours.

[![SILENCE walkthrough](field/silence.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#silence)

[**Replay storms**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/replay/) · [Code](https://github.com/SandeepMadhavarapu/SILENCE/blob/b64eea23cf0c2256364b7d36cbad3ac697157903/lab/run.py#L11-L25) · [Results](https://github.com/SandeepMadhavarapu/SILENCE/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/SILENCE/blob/main/engineering/decisions/01.md)

[Explore the flood maps](https://github.com/SandeepMadhavarapu/SILENCE/tree/main/engineering/maps)

---

### ClaimGuard · On-device document review

On 300 synthetic documents, ClaimGuard made **109 correct suggestions across 170 targets** and withheld all 130 cases that required a hold.

[![ClaimGuard walkthrough](field/claims.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#claims)

[**See evaluation**](https://claimguard-hackathon.vercel.app/evaluation.html) · [Code](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/ea9b55b602db237cd0ffd7cc2965da8d9cdee4d4/evidence-review/firebase-ai.mjs#L101-L124) · [Results](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/main/engineering/decisions/01.md)

---

### Urithi · M-PESA inheritance

Six answers give families a bilingual checklist for an inheritance appointment. The simulation sends disputed claims to a person for review.

[![Urithi walkthrough](field/urithi.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#urithi)

[**Try the prototype**](https://urithi-ke.vercel.app/) · [Code](https://github.com/SandeepMadhavarapu/urithi/blob/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b/lib/rules/engine.ts#L215-L242) · [Results](https://github.com/SandeepMadhavarapu/urithi/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/urithi/blob/main/engineering/decisions/01.md)

---

### PathWise · Student decision rules

I built **11 rule engines** that flag missing evidence before offering a decision. Six test suites cover 456 assertions.

[![PathWise animated diagram](field/system3.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#path)

[**Try PathWise**](https://path-wise-amber.vercel.app/) · [Code](https://github.com/SandeepMadhavarapu/PathWise/blob/750609ad289b9b6c1d80ba7d389d5305fa798cbb/pathwise-app/lib/engines/jurisdiction.ts#L83-L98) · [Results](https://github.com/SandeepMadhavarapu/PathWise/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/PathWise/blob/main/engineering/decisions/01.md)

---

### Angstrom Lab · Heat transfer

I used two simulated temperature signals to estimate thermal diffusivity. One aluminium sweep came within **0.02%** of the known value.

[![Angstrom Lab animated diagram](field/heat.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#heat)

[**Explore the simulation**](https://sandeepmadhavarapu.github.io/angstrom-lab/) · [Code](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/0340c42118eadf0e7caebf6f23f6b0fbfc451242/src/angstrom_lab/analysis/angstrom.py#L148-L174) · [Results](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/main/engineering/decisions/01.md)

[Rotate the 3D rig](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/main/engineering/models/rig.stl) · [Exploded view](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/main/engineering/models/exploded.stl)

---

### AAC Lab · Audio performance

For 80 seconds of stereo audio on two CPU threads, trial quantization took **4.1 seconds** and the transform took **143 milliseconds**.

[![AAC Lab animated diagram](field/aac.gif)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#aac)

[**View benchmark**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/5) · [Code](https://github.com/SandeepMadhavarapu/AAC/blob/2b9591ab49e7700ede36acae03ee5387c8bacc99/bench.py#L15-L43) · [Results](https://github.com/SandeepMadhavarapu/AAC/blob/main/engineering/results.csv) · [Decision](https://github.com/SandeepMadhavarapu/AAC/blob/main/engineering/decisions/01.md)

## More work

[Filter projects by category ↗](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#more)

<table>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/6"><img width="100%" src="reel/cup.webp" alt="WorldCup Oracle preview"><br><strong>WorldCup Oracle</strong></a><br><sub>Tournament forecasts</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/7"><img width="100%" src="reel/helios.webp" alt="HELIOS preview"><br><strong>HELIOS</strong></a><br><sub>Lunar energy</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/8"><img width="100%" src="reel/mediz.webp" alt="MediZ preview"><br><strong>MediZ</strong></a><br><sub>Patient guides</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/9"><img width="100%" src="reel/radar.webp" alt="TriAgent Radar preview"><br><strong>TriAgent Radar</strong></a><br><sub>Student opportunities</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/10"><img width="100%" src="reel/ihh.webp" alt="Immigrant Hall of Honor preview"><br><strong>Immigrant Hall of Honor</strong></a><br><sub>Oral history</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/11"><img width="100%" src="reel/zuri.webp" alt="Zuri Connect Africa preview"><br><strong>Zuri Connect Africa</strong></a><br><sub>Mobile money</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/12"><img width="100%" src="reel/meridian.webp" alt="Meridian preview"><br><strong>Meridian</strong></a><br><sub>Architecture</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/13"><img width="100%" src="reel/kinetic.webp" alt="Kinetic Imaging Lab preview"><br><strong>Kinetic Imaging Lab</strong></a><br><sub>Imaging research</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/15"><img width="100%" src="reel/verify.webp" alt="VerifyTech preview"><br><strong>VerifyTech</strong></a><br><sub>News animation</sub></td>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/18"><img width="100%" src="reel/portfolio.webp" alt="Earlier portfolio preview"><br><strong>Earlier portfolio</strong></a><br><sub>Interaction design</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#0/19"><img width="100%" src="reel/study.webp" alt="LLM efficiency study preview"><br><strong>LLM efficiency study</strong></a><br><sub>ML evaluation</sub></td>
<td></td>
</tr>
</table>

## Play me at chess

[<img width="300" src="chess/board.svg" alt="The current position in the live chess game">](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/chess/)

This game is live. Visitors share White and I play Black myself. [**Make a move**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/chess/)

## Engineering notes

[Choose an engineering challenge](CHALLENGES.md) · [What went wrong](FIELD.md#failure-museum)

**Recent engineering changes**

<!-- recent:start -->
- 2026-12-21 · [AAC](https://github.com/SandeepMadhavarapu/AAC/commit/62286b23d3b09605385121417fb5bf98267b0514) — Run AAC CPU tests on each push and pull request
- 2026-12-21 · [PathWise](https://github.com/SandeepMadhavarapu/PathWise/commit/ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5) — Require every test, lint, type and build check before manifest updates
- 2026-12-21 · [urithi](https://github.com/SandeepMadhavarapu/urithi/commit/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b) — Account for replenished slots in local container test and reject unexpected statuses
- 2026-12-21 · [SILENCE](https://github.com/SandeepMadhavarapu/SILENCE/commit/5256e16024706c6b3f714bffe16e5043389c6c9c) — Document clean setup, test scope and Codespaces entry
<!-- recent:end -->


[All 17 projects](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/)　 [Engineering OS](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/)　 [Compare results](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#lab)　 [Evidence vault](PROOF.md)

<details>
<summary>Explore by role and try difficult cases</summary>

[Software](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#1) · [Machine learning](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#2) · [Scientific computing](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#3) · [Systems](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#4) · [Frontend](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/atlas/#5)

[Try synthetic edge cases](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#play/0) · [Inspect source dependencies](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/0) · [Replay commit history](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#history/0) · [Ask about the code](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/ask.html)

[Research lab](FIELD.md#research-lab) · [Failure museum](FIELD.md#failure-museum) · [System diagrams](FIELD.md#engineering-x-rays) · [Project clips](FIELD.md#project-screenings) · [Contribute](CONTRIBUTE.md)

</details>

<details>
<summary>Project history</summary>

[Engineering journal](showcase/journal.md) · [Geography](FIELD.md#places) · [Timeline](field/timeline.md)

</details>

<details>
<summary>Engineering artwork and activity</summary>

[Explore the 3D portrait](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#sculpture/0)

[![Engineering fingerprint based on language mix and activity](field/signal.gif)](FIELD.md#digital-fingerprint)

[How to read the fingerprint](FIELD.md#digital-fingerprint) · [Test and benchmark reports](field/metrics.md) · [Profile health](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/audit.yml)

</details>

<details>
<summary>View daily commit counts by project</summary>


<picture>
  <source media="(prefers-color-scheme: dark)" srcset="showcase/network-dark.svg">
  <img width="100%" alt="28-day activity by project. Larger nodes and faster pulses indicate more commits." src="showcase/network-light.svg"></picture>

[SILENCE](https://github.com/SandeepMadhavarapu/SILENCE) · [ClaimGuard](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) · [Urithi](https://github.com/SandeepMadhavarapu/urithi) · [PathWise](https://github.com/SandeepMadhavarapu/PathWise) · [Weekly changes](showcase/journal.md)

</details>

<details>
<summary>Explore the 26-week contribution skyline</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="showcase/skyline-dark.svg">
  <img width="100%" alt="26 weeks of GitHub contributions, with one tower per day" src="showcase/skyline-light.svg">
</picture>

[Inspect individual days on the interactive skyline](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/#updates)

</details>

<details>
<summary>Check current builds, test runs and evaluation results</summary>

<!-- review:start -->

### Engineering dashboard

Public default branches · 2026-12-28 UTC · Latest run per workflow and trigger for each displayed revision, sampled from 20 recent branch runs. Empty results can reflect API limits. Follow the evidence links for study results and test methods.

| Project | Latest revision | Workflow | Evidence |
| --- | --- | --- | --- |
| [SILENCE](https://github.com/SandeepMadhavarapu/SILENCE) | [0bef059](https://github.com/SandeepMadhavarapu/SILENCE/commit/0bef059e0b2160fd956081c1fbadb7c815f4883c) · 2026-12-21 | [SILENCE tests · push · success](https://github.com/SandeepMadhavarapu/SILENCE/actions/runs/50859648423) · [All runs](https://github.com/SandeepMadhavarapu/SILENCE/actions) | [76 of 209 without reports](https://github.com/SandeepMadhavarapu/SILENCE/blob/0bef059e0b2160fd956081c1fbadb7c815f4883c/docs/robustness.md) |
| [ClaimGuard-Hackathon](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) | [211e702](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/commit/211e702ea15306ed771a17fc8ac268bfbf72b74c) · 2026-12-21 | [Web tests · push · success](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/actions/runs/50859638885) · [All runs](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/actions) | [Held-out OCR evaluation](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/tree/211e702ea15306ed771a17fc8ac268bfbf72b74c/evaluation/heldout) |
| [urithi](https://github.com/SandeepMadhavarapu/urithi) | [2606ecb](https://github.com/SandeepMadhavarapu/urithi/commit/2606ecbac48e2239c8c91876e449c8e960e749be) · 2026-12-21 | [Audit anchor · schedule · success](https://github.com/SandeepMadhavarapu/urithi/actions/runs/52215839784) · [Live site check · schedule · success](https://github.com/SandeepMadhavarapu/urithi/actions/runs/52200517027) · [npm_and_yarn in site - Update 1825703274 · dynamic · success](https://github.com/SandeepMadhavarapu/urithi/actions/runs/51991519636) · [All runs](https://github.com/SandeepMadhavarapu/urithi/actions) | [Ledger and consent checks](https://github.com/SandeepMadhavarapu/urithi/blob/2606ecbac48e2239c8c91876e449c8e960e749be/README.md#test-it) |
| [PathWise](https://github.com/SandeepMadhavarapu/PathWise) | [ca6734e](https://github.com/SandeepMadhavarapu/PathWise/commit/ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5) · 2026-12-21 | [PathWise tests · push · success](https://github.com/SandeepMadhavarapu/PathWise/actions/runs/50878003338) · [Verify dependency refresh · push · success](https://github.com/SandeepMadhavarapu/PathWise/actions/runs/50878003258) · [All runs](https://github.com/SandeepMadhavarapu/PathWise/actions) | [Rule engine verification](https://github.com/SandeepMadhavarapu/PathWise/blob/ca6734eeb8ac8ebf29817a6814d52ef525d6bfc5/README.md#verification) |
| [angstrom-lab](https://github.com/SandeepMadhavarapu/angstrom-lab) | [af8a500](https://github.com/SandeepMadhavarapu/angstrom-lab/commit/af8a500cf685c5705ce0168af971edc5e93531dd) · 2026-12-21 | [demo · push · success](https://github.com/SandeepMadhavarapu/angstrom-lab/actions/runs/50859656858) · [tests · push · success](https://github.com/SandeepMadhavarapu/angstrom-lab/actions/runs/50859656895) · [All runs](https://github.com/SandeepMadhavarapu/angstrom-lab/actions) | [Simulated thermal sweep](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/af8a500cf685c5705ce0168af971edc5e93531dd/README.md#results) |
| [AAC](https://github.com/SandeepMadhavarapu/AAC) | [62286b2](https://github.com/SandeepMadhavarapu/AAC/commit/62286b23d3b09605385121417fb5bf98267b0514) · 2026-12-21 | [CPU tests · push · success](https://github.com/SandeepMadhavarapu/AAC/actions/runs/50880235272) · [All runs](https://github.com/SandeepMadhavarapu/AAC/actions) | [CPU measurement](https://github.com/SandeepMadhavarapu/AAC/blob/62286b23d3b09605385121417fb5bf98267b0514/README.md) |
| [worldcup-oracle](https://github.com/SandeepMadhavarapu/worldcup-oracle) | [6998a7d](https://github.com/SandeepMadhavarapu/worldcup-oracle/commit/6998a7d43c7e1acfdab802c3f5e20197c70a1fae) · 2026-12-21 | [CI · push · success](https://github.com/SandeepMadhavarapu/worldcup-oracle/actions/runs/50880243634) · [All runs](https://github.com/SandeepMadhavarapu/worldcup-oracle/actions) | [Model assumptions](https://github.com/SandeepMadhavarapu/worldcup-oracle/blob/6998a7d43c7e1acfdab802c3f5e20197c70a1fae/docs/model-notes.md) |

[![Portfolio deployment](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml/badge.svg)](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml)

<!-- review:end -->

</details>
