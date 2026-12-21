![SM · Sandeep Madhavarapu · Software engineering and applied ML](field/identity.gif)

**Seeking Summer 2027 SWE and ML internships** · Computer Science at George Mason University · 2029

[**Résumé**](RESUME.md)　 [Portfolio](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/)　 [LinkedIn](https://www.linkedin.com/in/sandeep-madhavarapu/)　 [Ask about my work](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/ask.html)　 [Engineering journal](showcase/journal.md)

[**Engineering OS**](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/) · [Break my project](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#play/0) · [Research lab](FIELD.md#research-lab) · [Failure museum](FIELD.md#failure-museum) · [System diagrams](FIELD.md#engineering-x-rays)

<details>
<summary>30-second recruiter overview</summary>

I build web and mobile tools and study gaps in public data.

- **ML research** · [SILENCE](FIELD.md#research-lab) found 76 qualifying floods without nearby 311 reports.
- **AI engineering** · [ClaimGuard](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) checks hospital documents locally and defers uncertain cases.
- **Full-stack development** · [TriAgent Radar](https://triagent-radar.vercel.app/) tracks internships, hackathons and student policy updates.

[Contact me on LinkedIn](https://www.linkedin.com/in/sandeep-madhavarapu/)

</details>

### [SILENCE](https://github.com/SandeepMadhavarapu/SILENCE) · Where does NYC flood without a 311 report?

Across 59 storms, **76 of 209 floods at least four inches deep** had no street flooding report within 500 meters during the storm or the following 24 hours.

[![Explore the SILENCE storm replay](showcase/silence.webp)](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/replay/)

[Explore 27 storms](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/replay/) · [Research brief](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/research.html) · [PDF](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/silence.pdf)

<details>
<summary>How I matched reports to sensors and tested the result</summary>

![FloodNet and 311 to storm matching to reporting gaps](https://raw.githubusercontent.com/SandeepMadhavarapu/SILENCE/HEAD/docs/project-banner.svg)

Adding 311 context improved recall by 1.6 percentage points in the first inspection ranking test, but the confidence interval included zero. [Read the robustness checks](https://github.com/SandeepMadhavarapu/SILENCE/blob/HEAD/docs/robustness.md).

![Storm replay demo](assets/silence.gif)

</details>

### Selected projects

#### [ClaimGuard](https://claimguard-hackathon.vercel.app/evaluation.html) · [Source](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon)

I built a web and iOS tool that checks hospital claims for missing preauthorization references. Patient identifiers stay on the device.

<details>
<summary>What happens when the model is uncertain?</summary>

[![ClaimGuard preview](showcase/claims.webp)](https://claimguard-hackathon.vercel.app/evaluation.html)

![How ClaimGuard works](https://raw.githubusercontent.com/SandeepMadhavarapu/ClaimGuard-Hackathon/HEAD/docs/project-banner.svg)

On a 300-document evaluation, the system suggested 109 of 170 target values correctly. It made no incorrect suggestions and withheld all 130 cases that required a hold. Those results apply to this set. [Watch the walkthrough](https://youtu.be/xeK5fRvlBDI).

![ClaimGuard demo](assets/claims.gif)

</details>

#### [Urithi](https://urithi-ke.vercel.app/) · [Source](https://github.com/SandeepMadhavarapu/urithi)

My bilingual prototype turns six answers into a document checklist and letters for families claiming a relative’s M-PESA balance.

<details>
<summary>How do consent and disputed claims work?</summary>

[![Urithi preview](showcase/urithi.webp)](https://urithi-ke.vercel.app/)

![How Urithi works](https://raw.githubusercontent.com/SandeepMadhavarapu/urithi/HEAD/docs/project-banner.svg)

The prototype separates family consent from payment decisions and flags disputed cases for human review. [Explore the ledger and consent checks](https://github.com/SandeepMadhavarapu/urithi#test-it).

![Urithi demo](assets/urithi.gif)

</details>

#### [TriAgent Radar](https://triagent-radar.vercel.app/)

I built a dashboard for international students to track internships, hackathon deadlines and OPT/CPT updates in one place.

<details>
<summary>See how the dashboard works</summary>

[![TriAgent Radar preview](showcase/radar.webp)](https://triagent-radar.vercel.app/)

The dashboard groups opportunities and policy updates by topic so students can check the original source.

![TriAgent Radar demo](assets/radar.gif)

</details>

**Tools I use** · TypeScript · React · Python · SQL · Supabase · Firebase

#### [PathWise](https://github.com/SandeepMadhavarapu/PathWise)

Eleven rule engines evaluate a single student timeline. When evidence is missing, the result can stay unresolved.

[Watch the project clips](FIELD.md#project-screenings) · [See the project timeline](field/timeline.md) · [Nairobi to Fairfax](FIELD.md#places)

[Explore source dependencies](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#engineer/0) · [Replay commits](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#history/0) · [3D portrait](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#sculpture/0) · [Contribute](CONTRIBUTE.md)

### Engineering activity

[![Engineering fingerprint based on language mix and activity](field/signal.gif)](FIELD.md#digital-fingerprint)

[How to read the fingerprint](FIELD.md#digital-fingerprint) · [Test and benchmark reports](field/metrics.md) · [Profile health](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/audit.yml)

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

Public default branches · 2026-12-21 UTC · Final checks are linked when available at capture time. Follow the evidence links for study results and test methods.

| Project | Latest revision | Workflow | Evidence |
| --- | --- | --- | --- |
| [SILENCE](https://github.com/SandeepMadhavarapu/SILENCE) | [b64eea2](https://github.com/SandeepMadhavarapu/SILENCE/commit/b64eea23cf0c2256364b7d36cbad3ac697157903) · 2026-12-20 | [success at snapshot](https://github.com/SandeepMadhavarapu/SILENCE/actions/runs/50714341384) · [Latest workflows](https://github.com/SandeepMadhavarapu/SILENCE/actions) | [76 of 209 without reports](https://github.com/SandeepMadhavarapu/SILENCE/blob/b64eea23cf0c2256364b7d36cbad3ac697157903/docs/robustness.md) |
| [ClaimGuard-Hackathon](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) | [ea9b55b](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/commit/ea9b55b602db237cd0ffd7cc2965da8d9cdee4d4) · 2026-12-21 | [success at snapshot](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/actions/runs/50712482799) · [Latest workflows](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/actions) | [Held-out OCR evaluation](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/tree/ea9b55b602db237cd0ffd7cc2965da8d9cdee4d4/evaluation/heldout) |
| [urithi](https://github.com/SandeepMadhavarapu/urithi) | [c0d5ae1](https://github.com/SandeepMadhavarapu/urithi/commit/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b) · 2026-12-21 | [success at snapshot](https://github.com/SandeepMadhavarapu/urithi/actions/runs/50737782198) · [Latest workflows](https://github.com/SandeepMadhavarapu/urithi/actions) | [Ledger and consent checks](https://github.com/SandeepMadhavarapu/urithi/blob/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b/README.md#test-it) |
| [PathWise](https://github.com/SandeepMadhavarapu/PathWise) | [750609a](https://github.com/SandeepMadhavarapu/PathWise/commit/750609ad289b9b6c1d80ba7d389d5305fa798cbb) · 2026-12-21 | [success at snapshot](https://github.com/SandeepMadhavarapu/PathWise/actions/runs/50712478013) · [Latest workflows](https://github.com/SandeepMadhavarapu/PathWise/actions) | [Rule engine verification](https://github.com/SandeepMadhavarapu/PathWise/blob/750609ad289b9b6c1d80ba7d389d5305fa798cbb/README.md#verification) |
| [worldcup-oracle](https://github.com/SandeepMadhavarapu/worldcup-oracle) | [a5a210b](https://github.com/SandeepMadhavarapu/worldcup-oracle/commit/a5a210b6e274f9e695b86b3cb9e63bf80e5113cf) · 2026-12-21 | [success at snapshot](https://github.com/SandeepMadhavarapu/worldcup-oracle/actions/runs/50738493044) · [Latest workflows](https://github.com/SandeepMadhavarapu/worldcup-oracle/actions) | [Model assumptions](https://github.com/SandeepMadhavarapu/worldcup-oracle/blob/a5a210b6e274f9e695b86b3cb9e63bf80e5113cf/docs/model-notes.md) |

[![Portfolio deployment](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml/badge.svg)](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml)

<!-- review:end -->

</details>
