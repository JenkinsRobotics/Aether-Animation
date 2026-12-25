# Developer notes

Working notes for contributors, newest first where dated. The product overview is in [README.md](README.md).

## Product scope — November 7, 2026

Read [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md) for the animatronics/rig-control
workflow, the separate Aether Avatar scope, character-pack ownership and the
proposed JaegerAI/JaegerAgent integration. Requested, simulated and measured
hardware state are distinct; complete digital-twin feedback remains planned.
The historical migration notes below do not expand this product boundary.

## GitHub checkout handoff — 2026-10-10

Active development is now in `Aether-Animation`. The existing app snapshot was
imported from `Temp Aether` into this GitHub-linked checkout. Source history and
original starter files are preserved there; this checkout keeps its GitHub
history and origin. No upload or running-installation cutover was performed.
Studio (server, Drive and shared packages) lives in `../AetherStudio`.
Earlier migration notes below describe historical folder names.

## Local repository handoff — 2026-10-09

This is the new local development home. The folder split, package boundaries,
setup/build integration and local Git history are complete. The original monorepo
remains the running deployment and historical backup. The GitHub origin is configured; see SOURCE_HISTORY.json.
See [development setup](../AetherStudio/LOCAL_DEVELOPMENT.md) and
[verification](../AetherStudio/migration/LOCAL_STRUCTURE_COMPLETE.md).
The earlier extraction notes below describe the initial snapshot.

# aether-animation

Local migration candidate for Aether. Extracted from the current working source,
including uncommitted changes. **Production still uses the original Aether Studio
checkout.** Read `MIGRATION.md` before switching development to this folder.

## Build

Use Node 22.12+ and npm. From `web`:

```sh
npm ci
npm run build
```

Shared Aether packages are versioned archives under `vendor/`, with lockfile
integrity checks. No frontend imports source from the original checkout. Archives
are temporary local distribution until the package registry is configured.
The platform serves these builds using `aether-platform/projects.json`.

The existing product README is retained as `README.pre-split.md` where present.
Some older paths in historical documentation refer to the former monorepo.


## Portable CAD Part22 reader — 2026-10-24 (source only)

The canonical workspace codec accepts embedded CAD Part22 records and retains
`distanceSide` constraint intent without interpreting CAD geometry. Older Part
versions remain accepted; Part23 and invalid headers are refused. CAD owns the
new distance semantics and will consume an immutable codec snapshot. No running
Animation installation or playback behavior changes here. The 78 focused
workspace version, reader, joint-pose and bridge tests pass; CAD package/reopen
qualification is recorded in its own source status before release.
