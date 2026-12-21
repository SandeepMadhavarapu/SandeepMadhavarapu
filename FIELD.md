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
