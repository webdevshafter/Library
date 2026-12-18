# Codex handoff — Shafter Library Rev 1

Status as of December 18, 2026: Rev 1 is packaged locally, not confirmed committed or deployed. Original 12 images and four policy PDFs are now supplied in the package; the older knowledge file predates their receipt. Preserve that file as the original record.

## Environment
- Local parent folder: `D:\dmorgan\Documents\Consulting Work\City of Shafter`
- GitHub: https://github.com/webdevshafter/Library
- Development: `staging`; production: `main` (never commit directly).
- Cloudflare Pages project: `shafter-library`; build command `exit 0`; output `site`; production branch `main`.
- Preview: https://staging.shafter-library.pages.dev (deployment not verified).
- Planned public domain: library.shafterca.gov; confirm with IT before DNS changes.

## First task for Codex
Read AGENTS.md and 1-project-knowledge.md. Inspect the local folder and remote repository before changing anything. Do not overwrite unrelated work. Clone into a dedicated Library folder if needed. Fetch and inspect staging; create a revision branch based on staging and import the prepared site and root documentation. Do not publish the reference archive or original prompt to the site. Review differences against the original source. Check local links, assets, keyboard navigation, contrast, headings, alt text, 360px layout, PDF accessibility and open-status behavior. Report any outstanding issues rather than claiming compliance. Commit with a plain message and open one PR targeting staging; do not merge into main. After authorized staging merge, verify Cloudflare preview deployment and report actual URL and commit SHA. Do not alter production DNS or credentials.

## Previous diagnostics
GitHub connector authenticated as webdevshafter and reported push/admin permission. Initial branch creation returned 403 Resource not accessible by integration; after user authorization it succeeded. Test branch staging-access-test contains github-access-test.txt, commit e9902a088b578f11bf07362a7ed5e8f69e9e3d96. Leave it alone unless asked to clean up. Direct Git DNS failures were reported in the earlier chat; re-test in the local Codex environment. No credentials are included.

## Open decisions
David: review legacy links. City: accessibility statement and policy accessibility. IT: final domain and new pages/features. Spanish content undecided. Do not invent facts or add stock imagery. No sitemap until final domain confirmed. Full browser and accessibility QA remains pending.

## Source references
reference/ contains the original homepage ZIP and initial setup prompt for comparison only. The original Claude artifact link is https://claude.ai/artifact/4V8sdR5ThX4bExmHYB1dGW . The prepared site is under site/.
