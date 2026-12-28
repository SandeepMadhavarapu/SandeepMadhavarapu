# Engineering workspace

The workspace is a static page served at `/command-center/`. It reads the root
`projects.json` catalog and runs the bundled ClaimGuard validator in the browser.
The scenarios and benchmark are synthetic. They do not run OCR, inference,
registry lookups or payer verification. The reference-only baseline is a teaching
comparison, not a previous production implementation.

The project map and role tracks use the existing catalog. The time machine
shows the saved public GitHub commit history for the validator and links to each
original commit. Refresh it with `python command-center/build-history.py` using
an authenticated GitHub CLI. Review the resulting snapshot before committing.

`claim-check.mjs` is copied without modification from
`SandeepMadhavarapu/ClaimGuard-Hackathon` at
`211e702ea15306ed771a17fc8ac268bfbf72b74c`. Its Apache 2.0 license is included
in `CLAIMGUARD-LICENSE.txt`, with the upstream notice in `CLAIMGUARD-NOTICE.txt`.
Only the validator is bundled here. When updating it, update the pinned source links in
`index.html` and `workspace.mjs`, refresh the history and run the tests.

Run `node --test command-center/engine.test.mjs` from the repository root.
Serve the repository over HTTP to preview the workspace locally.
