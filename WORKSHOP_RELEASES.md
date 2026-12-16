# Workshop release sync

Sync Workshop releases runs at minute 23 of each hour on GitHub Actions. GitHub may delay scheduled jobs. The official Gen1Recomp index supplies new projects. Existing GitHub release pins are checked directly with their creators. No mod upload to Phosphor is needed. The catalog links to creator files. Players choose whether to install or update. A catalog change never edits saves or mod switches.

Use Actions → Sync Workshop releases → Run workflow on main for an immediate scan. The inspection job has read access. It does not execute mod code. It verifies archive integrity, size and paths, manifest identity, dependency availability, permissions, engine fit and source continuity. New projects keep creator attribution and direct-source status. A passing scan does not certify safety, redistribution rights or playability.

Only a validated data patch reaches the publishing job. A non-fast-forward push fails closed. On the next run the scan starts from current main. An explicit Pages dispatch deploys successful changes because bot pushes do not trigger Pages. Check the Pages run and compare the live manifest with main. The workshop-report artifact records each candidate and holds. Unavailable sources keep the previous pin and are retried. A broken or unavailable creator file still cannot be downloaded.

## Holds and rollback

Keep a listing ID or lower-case owner/repository in scripts/workshop-holds.json to pause it. To roll back, add the hold and restore the last known-good data for that listing from git in the same change. Run npm run build:manifest, npm test, npm run lint and npm run build before merging. Verify the website and /v1/manifest.json. Rollback repairs the listing for future downloads. It does not downgrade installed mods. Remove the hold after a fixed release is verified.

The original scanner intentionally flags every legacy callback. Gmarc's Gen 2 Voxel Mod 1.0.19 was checked individually. Phosphor routes its mouse events through PointerBridge and a Crystal simulator run rendered the first-person camera. Keep the digest-specific decision scoped to that archive. Review new callback patterns before promoting them. Do not overwrite a manual pin from stale survey reports.

For ZIPs committed at the creator repository root, compare the pinned commit with the current default branch. Require a unique matching name and verify the Git blob before calculating the published SHA-256. Renamed or split projects need manual review. The manifest date reflects the latest published release across both source types. Use Actions for the last check time.
