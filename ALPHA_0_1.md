# Aether Animation — Alpha 0.1

Release tag: `v0.1.0-alpha.1`. This is a developer preview.

## Product scope — November 7, 2026

Animation focuses on animatronics, physical rig control and a digital
representation of the mechanism. Digital avatar agents and VTuber presentation
belong to the separately planned Aether Avatar product. See
[product scope and integration boundaries](PRODUCT_SCOPE.md).
This clarifies development direction without changing this release's features
or file formats. Measured-state digital-twin workflows remain planned.

## Shared interface

The approved Model Studio design is the default: a transparent document header,
compact app/settings/account controls, floating resizable side cards, matched
216px default side widths, a separate auxiliary tray and contextual tool trays.
Saved layout and theme preferences remain respected. The shared presentation is
implemented in Aether UI rather than copied into each product. Existing product
commands, document formats and engine ownership are retained.

All eight frontends consume Aether UI `0.2.0-alpha.145` and artwork
`0.2.0-alpha.27`. Product-specific session packages retain their existing runtime
code with compatible peer metadata. Model Studio rendering and environment
presets, shared feature-tree controls, icons and branding remain in Aether UI
and Aether Assets.

## Get the versioned packages

The large dependency archives are attached to the GitHub release. After checking
out this tag, run:

```sh
python3 tools/fetch-vendor.py
```

The script verifies every archive against `vendor-manifest.json` before installing
it in the expected local vendor path. It can be rerun without downloading verified
files. Then follow the normal repository setup instructions.

For the web frontend, run `npm ci` and `npm run build` from `web/`.
Use the product README for backend requirements and development commands.

The web build archive is a frontend bundle, not a desktop installer or a bundled
server. Product APIs must be provided for connected operations.

## Current limits

The existing Python animation engine owns evaluation, rigs, constraints and output semantics. Its HTTP bridge is required for live editor operations. The Animate workspace retains its working timeline and a top tool tray. Hardware output qualification and production deployment remain separate from this interface release.

The web Show and Hardware workspaces remain disabled pending their session
bridges. A moving preview is not measured hardware feedback.

Third-party components and artwork retain their individual licenses and
attributions. This release does not change those terms.

## Source codec compatibility — 2026-10-24

Workspace graph schema 2 now protects contact sets, enable-all contact intent and
cam relations from older readers that would otherwise discard them. Plain graphs
retain schema 1 and byte-identical archive roundtrips. The current reader accepts
both versions, upgrades legacy unversioned contact intent on save, and refuses
noninteger/future graph versions and nonboolean contact flags.

Validation: 66 focused workspace/bridge/Part-version tests, a frozen CAD codec19
reader refusal of an actual contact archive, and old/new/old byte-identical plain
archive roundtrips. CAD adopts this through an immutable package; no Animation
installation, UI or engine deployment changed.

## Source workspace pose corrections — 2026-10-24

Assembly tree solving now follows mates from either grounded endpoint, retaining
rest transforms, and reports conflicting grounded poses instead of calling them
satisfied. Floating components keep one directed root. Coupled DOFs resolve in
dependency order, independent of relation creation order; cyclic relations are
refused atomically and during file loading. Signed ratios remain the authority
for reversal. No document fields or archive schema changed.

Validation: 76 workspace/bridge/Part-version tests pass, including all eight mate
kinds with reversed grounding, offset frames, multi-turn relation chains,
suppression, conflicting anchors, cycle refusal and save/reopen. CAD will adopt
this source commit through its immutable codec snapshot. No Animation app release
or installed runtime is changed.
