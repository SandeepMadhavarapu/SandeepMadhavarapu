# Engineering OS · Measurement archive

[Browse the interactive timeline](https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/os/#history/0) · [Latest browser report](performance.json) · [Test history](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/reproduce.yml) · [Profile health](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/audit.yml)

## Reading a version

Each project JSON is keyed by the first 12 characters of a public commit. Use the full revision inside the file when citing results. The day is the commit date. Snapshots start at the first successful collection, so older commits may have no measurements. Git history preserves the version of the [collector](../os/collect.py) used at each build.

- **Files** counts tracked paths. Language sizes use selected source extensions and omit large, generated and vendor files.
- **Imports** counts unique resolved local file pairs. The parser uses path patterns. Re-exports, package aliases and runtime loading can make the graph incomplete.
- **Branches** counts branch keywords, including possible matches in strings and comments. **Tests** counts files matching test naming patterns. See the runner logs for actual executed cases.
- **Digest** identifies the source report text used by the collector. Study measurements are extracted from published reports. The nightly build does not refit models or collect new patient data.

## Reproduce the data selection

For SILENCE, see the [sample definitions](https://github.com/SandeepMadhavarapu/SILENCE/blob/main/docs/robustness.md) and the [ingestion workflow](https://github.com/SandeepMadhavarapu/SILENCE#readme). Public sources include FloodNet NYC, NYC 311, FieldKit, NOAA MRMS and ASOS. Keep synthetic replay checks separate from real-world estimation.

For ClaimGuard, compare only the private-layout summaries on the same synthetic sample and model build. [Nano](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/main/evaluation/heldout/results-B-chrome-nano-f5ebfe8.json) and [Gemma 4](https://github.com/SandeepMadhavarapu/ClaimGuard-Hackathon/blob/main/evaluation/heldout/results-B-chrome-gemma4-f5ebfe8.json) each used 50 pages on build f5ebfe8. Latency depends on hardware.

## Browser measurements

Daily JSON reports record HTML plus JSON bytes before compression, local Chrome DOM readiness in milliseconds and automated accessibility findings. DOM readiness precedes some data loading. This is a lab measurement. The test checks six views at four widths and runs selected WCAG A/AA rules in light mode. Manual accessibility and physical-device checks remain separate. The size and timing budgets are 1.5 MB and 3 seconds. A 35% size increase or a timing increase above both 900 ms and twice the last result produces a warning.
