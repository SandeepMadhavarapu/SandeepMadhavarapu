# Engineering field guide

[30-second overview](README.md) · [Timeline](field/timeline.md) · [Test and benchmark reports](field/metrics.md) · [Weekly journal](showcase/journal.md)

## Research lab

**Can city inspectors find floods that no one reports?** In SILENCE I matched FloodNet readings with street flooding requests within 500 meters during each storm and the next 24 hours. A missing match tells us about the reporting system. It cannot tell us whether anyone saw the flood.

| Experiment | Result | Interpretation |
|---|---|---|
| Count floods at least four inches deep | 76 of 209 unmatched across 59 storms | The estimated share was 36%. The storm bootstrap interval spans 29% to 51%. |
| Rank ten quiet sensors per storm | Radar and history recovered 58.2% of silent floods across 19 scored storms | This measures how many events the top ten captured. |
| Add 311 context | Recall rose to 59.8% | The difference was 1.6 percentage points with a 95% interval from −1.4 to +5.7 points. |

[Read the study](https://github.com/SandeepMadhavarapu/SILENCE) · [Compare sample definitions](https://github.com/SandeepMadhavarapu/SILENCE/blob/main/docs/robustness.md) · [Replay a storm](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/replay/) · [Run the checks](https://github.com/SandeepMadhavarapu/SILENCE/blob/main/ENGINEERING.md#reproduce-a-check)

## Failure museum

<details>
<summary>SILENCE · Hold out whole storms</summary>

Adding 311 context raised recall at ten from 58.2% to 59.8%. The interval for the difference included zero. A missing report cannot establish that nobody observed flooding.

**Decision**  
Keep the newest five storms out of the development sample. The smaller evaluation set makes uncertainty harder to ignore.

[Inspect implementation](https://github.com/SandeepMadhavarapu/SILENCE/blob/b64eea23cf0c2256364b7d36cbad3ac697157903/lab/run.py#L11-L25) · [Check the measurements](https://github.com/SandeepMadhavarapu/SILENCE/blob/b64eea23cf0c2256364b7d36cbad3ac697157903/README.md#L12-L17)

</details>

<details>
<summary>ClaimGuard-Hackathon · Constrain the model to document slots</summary>

On the standard synthetic set, 109 of 170 targets were correct and 61 were held. A degraded copy produced a wrong suggestion. The zero-error result only applies to the standard set.

**Decision**  
Keep values local and constrain the model to a slot selection. A cloud fallback can still process the masked layout.

[Inspect implementation](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/ea9b55b602db237cd0ffd7cc2965da8d9cdee4d4/evidence-review/firebase-ai.mjs#L101-L124) · [Check the measurements](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/ea9b55b602db237cd0ffd7cc2965da8d9cdee4d4/README.md#L247-L252)

</details>

<details>
<summary>urithi · Make missing dates explicit</summary>

A separate payout load test exposed HTTP 500 responses under racing duplicates. The corrected test recorded one confirmation per payout. The CSV leaves unreported response counts blank.

**Decision**  
Preserve uncertainty, show the verification warning and keep the rule version attached to the plan.

[Inspect implementation](https://github.com/SandeepMadhavarapu/urithi/blob/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b/lib/rules/engine.ts#L215-L242) · [Check the measurements](https://github.com/SandeepMadhavarapu/urithi/blob/c0d5ae10bc9c8cd69b0eec04fa049703a34df28b/README.md#L126-L131)

</details>

<details>
<summary>PathWise · Keep jurisdiction evidence explicit</summary>

Malformed records previously reached array operations and threw. The guard avoids that crash. Passing assertions cannot establish coverage of every jurisdiction.

**Decision**  
Discard unreadable entries before selection. With no usable history, return undefined and preserve the evidence gap.

[Inspect implementation](https://github.com/SandeepMadhavarapu/PathWise/blob/750609ad289b9b6c1d80ba7d389d5305fa798cbb/pathwise-app/lib/engines/jurisdiction.ts#L83-L98) · [Check the measurements](https://github.com/SandeepMadhavarapu/PathWise/blob/750609ad289b9b6c1d80ba7d389d5305fa798cbb/README.md#L183-L188)

</details>

<details>
<summary>angstrom-lab · Model the far end of the rod</summary>

The short-rod fit had 0.006% bias across 200 simulations. Its nominal 95% interval covered 91% of trials. Hardware validation remains separate.

**Decision**  
Use both phase and amplitude. The more complex fit needs the rod dimensions and an explicit model check.

[Inspect implementation](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/0340c42118eadf0e7caebf6f23f6b0fbfc451242/src/angstrom_lab/analysis/angstrom.py#L148-L174) · [Check the measurements](https://github.com/SandeepMadhavarapu/angstrom-lab/blob/0340c42118eadf0e7caebf6f23f6b0fbfc451242/README.md#L51-L56)

</details>

<details>
<summary>AAC · Measure the stages before parallelizing</summary>

Batching gains costs memory. A parallel packer was slower on this CPU, so device and workload belong beside every performance claim.

**Decision**  
Compare stages on the same 80 seconds of stereo audio. Testing 31 gains took 4.1 seconds versus 143 milliseconds for the transform.

[Inspect implementation](https://github.com/SandeepMadhavarapu/AAC/blob/2b9591ab49e7700ede36acae03ee5387c8bacc99/bench.py#L15-L43) · [Check the measurements](https://github.com/SandeepMadhavarapu/AAC/blob/2b9591ab49e7700ede36acae03ee5387c8bacc99/README.md#L58-L63)

</details>

### A promising result that did not hold up

The 311 model had the highest primary score. Its uncertainty interval still allowed a small loss. I kept the simpler radar model as a comparison and reported the outcome across storm and depth thresholds. The evidence leaves the value of 311 context unresolved.

### Five wrong references

In [ClaimGuard’s synthetic set B](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/HEAD/ENGINEERING.md), the on-device model read 20 of 32 readable references correctly, misread five and deferred seven. It also held all 18 mandatory reviews. A single accuracy number would hide the difference between a wrong suggestion and a request for help.

### Two failure modes the prototypes guard against

- **Urithi** — Silence during an objection period does not prove consent. The online process remains a simulation.
- **PathWise** — A missing rule can turn into an incorrect denial. The engine can return “Unable to verify” when evidence is incomplete.

## Engineering X-rays

<details>
<summary>SILENCE · Flood research</summary>

![SILENCE technical flow](field/system0.gif)

Flood reports depend on people making a call. I matched sensor events with reports and built a replay so readers can change the matching window.

A quiet sensor can mean no flooding, no report or a gap in coverage. I held out entire storms and kept the target sensor out of predictors.

Across 59 storms, 76 of 209 qualifying floods had no nearby report. Only 19 storms contributed to the primary ranking score.

Change the radius in the [replay](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/replay/) and inspect which events change category.

[Source](https://github.com/SandeepMadhavarapu/SILENCE) · [Reproduction guide](https://github.com/SandeepMadhavarapu/SILENCE/blob/HEAD/ENGINEERING.md#reproduce-a-check) · [Static flow](field/system0.svg)

</details>

<details>
<summary>ClaimGuard · On-device review</summary>

![ClaimGuard technical flow](field/system1.gif)

A clerk needs the right reference even when several numbers look alike. I built a review flow that reads locally and validates a proposed slot before showing a value.

A confident extraction can still point at the wrong number. Masking keeps identifiers local, while the validation step can send an uncertain document back to a reviewer.

In synthetic set B, Nano gave five wrong answers among 32 readable references. A separate 300-document evaluation recorded 109 correct suggestions out of 170 targets and zero wrong suggestions. Different sets cannot establish an improvement.

Compare wrong suggestions, correct suggestions and deferrals separately. Check the mandatory holds before interpreting accuracy.

[Source](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon) · [Reproduction guide](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/HEAD/ENGINEERING.md#reproduce-a-check) · [Static flow](field/system1.svg)

</details>

<details>
<summary>Urithi · Inheritance tools</summary>

![Urithi technical flow](field/system2.gif)

A family needs to know what to bring before visiting an office. I built a six-question flow in English and Kiswahili that prepares a checklist and letters locally.

Balance bands avoid asking for exact amounts. In the simulated online flow a seven-day objection window cannot prove affirmative consent. No money moves.

The README records 62 unit tests and 100% line and branch coverage for the rules engine. This scope excludes external payment and identity systems.

Try a contested case in the simulation. Check the referral path and run the coverage report with `npm run test:coverage`.

[Source](https://github.com/SandeepMadhavarapu/urithi) · [Reproduction guide](https://github.com/SandeepMadhavarapu/urithi/blob/HEAD/ENGINEERING.md#reproduce-a-check) · [Static flow](field/system2.svg)

</details>

<details>
<summary>PathWise · Student rules</summary>

![PathWise technical flow](field/system3.gif)

One change in a student timeline can affect several decisions. The project runs the same facts through eleven rule engines and shows the supporting rules.

Missing evidence can look like a negative decision. The engines preserve an explicit unknown when a jurisdiction or required fact is unsupported.

The verification table records 456 assertions across six suites. Jurisdiction coverage varies.

Compare a supported case with a missing-jurisdiction fixture. Confirm the second result stays unresolved.

[Source](https://github.com/SandeepMadhavarapu/PathWise) · [Reproduction guide](https://github.com/SandeepMadhavarapu/PathWise/blob/HEAD/ENGINEERING.md#reproduce-a-check) · [Static flow](field/system3.svg)

</details>

## Project screenings

These short loops use recorded interfaces. The profile’s still images refresh separately from the live demos.

<details>
<summary>SILENCE · Explore a storm</summary>

![silence walkthrough](field/silence.gif)

</details>

<details>
<summary>ClaimGuard · Inspect an evaluation</summary>

![claims walkthrough](field/claims.gif)

</details>

<details>
<summary>Urithi · Prepare a visit</summary>

![urithi walkthrough](field/urithi.gif)

</details>

<details>
<summary>TriAgent Radar · Browse opportunities</summary>

![radar walkthrough](field/radar.gif)

</details>

## Places

![Nairobi, Fairfax and New York City](places.svg)

I’m from Nairobi and study computer science in Fairfax. I use New York City’s public data to study flood reporting. Urithi grew out of a question closer to home about how families in Kenya can prepare for an M-PESA inheritance claim.

## Digital fingerprint

![Four connected bands of project activity](field/signal.gif)

From the center out, the bands represent SILENCE, ClaimGuard, Urithi and PathWise. Language count shapes the ridges. Commit count sets the angle. Active dates affect their depth and pulse speed. Lines connect each project to the portrait and do not imply software dependencies. The portrait covers the previous 28 days and refreshes weekly.

[Static artwork](field/signal.svg) · [Input data](field/inputs.json) · [Renderer](identity.cjs) · [Monitoring runs](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/audit.yml)
