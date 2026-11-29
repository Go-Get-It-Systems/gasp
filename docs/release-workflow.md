# GASP development and beta release workflow

Project decision approved on 27 November 2026. This is the shared release policy for developers and coding agents. CLAUDE.md and AGENTS.md reference this document so the policy has one source of truth.

## Source and integration

1. Make changes in a dedicated work branch based on the current main. Preserve unrelated work and existing recovery references.
2. Open a pull request to main. Describe the problem, resulting behavior, relevant validation and remaining limitations.
3. Review the final diff and verify the required checks on the exact current PR commit. Recheck after any new commit. Do not bypass failing checks or merge conflicts.
4. Merge the reviewed, authorized change to main. Preserve recovery branches or tags when requested; do not reorganize or delete branches as an incidental release step.

## User-facing release notes (What's New)

- For every user-visible feature, change or fix, review `constants/productUpdates.ts` in the same pull request. Explain the resulting behavior in English and Portuguese; group related implementation commits into a single useful announcement.
- Map each announcement to the included app/backend revisions in the release record. Do not announce prototypes, unpublished branches, CI-only changes, documentation-only commits or unvalidated experiments as available features.
- Preserve existing update IDs and historical entries so read state stays meaningful. Give each new announcement a unique ID, accurate availability status and the release date of the behavior it describes.
- Keep notes brief and include limitations that affect testing. Only use action routes valid for the intended audience; do not send personal accounts into owner-only Studio screens.
- Before beta compilation, check the catalog schema, both translations, duplicate IDs, ordering and navigation targets. Record a visual check when layout changes are involved.
- This catalog is bundled with the app. A source update alone does not change What's New in an installed beta; follow the main-based build and distribution steps below. TestFlight's What to Test is separate and should be aligned with the same released behavior.

## Device and end-to-end test alignment

- Before every coordinated test, verify that all participating simulators and physical devices run the same intended app version and source revision. For development clients, also verify the loaded JavaScript bundle and development server; the installed binary alone does not identify the running code.
- Confirm that every participant uses the same API environment and backing data services, with a compatible deployed backend revision. Shared Firebase authentication does not mean two API environments share users, friend requests, campaigns or likes.
- Record the app revision/build, API environment/backend revision, device and signed-in test account before comparing results. Do not infer the environment from a familiar account name or screen.
- If versions or environments differ, align them before testing. Do not treat a cross-environment mismatch as an application failure or a passing end-to-end test. Mixed-version testing is a separate, explicitly identified compatibility scenario.

## Beta compilation

1. A distributable beta MUST be compiled from a commit already integrated into main, after its checks pass. Do not distribute a feature-branch or preparation-branch build as the official beta.
2. Use a clean checkout of that exact main commit. Verify the API destination, build profile, update channel and signing team before compilation; exclude local experiments, temporary files and integration-environment overrides.
3. Record the source commit, app version, build number, profile/channel, compilation result and artifact reference. Reuse suitable existing signing credentials; do not rotate them incidentally.
4. Code added after a build is not present in that binary. Build again from main when approved changes need to be included. Select the recorded artifact explicitly; do not rely on an ambiguous latest build.

## Distribution and deployments

- Merge, compilation, Apple submission, TestFlight assignment and backend deployment are separate actions. State which has actually completed. Respect authorization already given for each action; do not request it again unless scope changes.
- A request to version or compile does not itself authorize invitations, TestFlight distribution or backend deployment.
- Before merging a backend change, inspect its deployment triggers and explain any automatic production effect. Do not assume main is disconnected from deployment.
- Before distributing, confirm the app/API combination, applicable Apple requirements, manual group settings and exactly the authorized testers. Keep visual/device checks visible as pending until performed.
- Preserve the rollback reference for the prior known-good code and record relevant configuration/data changes. A Git rollback alone does not restore migrated data or storage permissions.

## Clear status reporting

Report these states distinctly: implemented locally, committed, pushed, reviewed, merged to main, main checks passed, compiled, submitted, and distributed. “Prepared for beta” must name whether code or an actual installable artifact is ready, and identify any remaining validation.

This document defines the required workflow; it does not claim that every gate is mechanically enforced by CI. Any future automation should implement this same sequence. Project-owner instructions can explicitly change this policy; record the decision here to keep future work aligned.
