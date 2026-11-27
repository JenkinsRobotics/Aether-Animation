# Aether Animation — product scope

Direction confirmed by Jonathan, November 7, 2026. This supersedes earlier
descriptions of Animation as a combined animation, avatar and animatronics
product. The product and repository names remain Aether Animation and
`Aether-Animation`; this decision does not rename packages or file formats.

## Product purpose

Animatronics and rig control: model, rehearse and operate physical mechanisms.
The primary object is a physical rig and its digital representation. Timeline
animation and live puppeteering support that engineering workflow.

**Intended workflow:** import a mechanism → define joints and limits → map and
calibrate actuators → rehearse motion → operate hardware → inspect feedback.

Animation owns mechanism rigs, kinematics, joint relationships, poses, motion
curves, sequences, rig puppeteering, actuator mappings, calibration, output
adapters, device firmware and operational controls. CAD supplies geometry;
Animation does not become a second CAD modeller. Sound and physical display
cues remain relevant when coordinated with mechanism motion.

The digital-twin direction distinguishes requested, simulated and measured
state. A command acknowledgement or moving preview does not establish actual
joint position. Expose feedback availability, timestamps, stale readings and
connection health. Full measured-state operation remains a development target.

## Product boundaries

| Product | Responsibility |
| --- | --- |
| Aether Animation | Physical rig authoring, rehearsal, control and feedback. |
| Aether Avatar (planned separate repository) | Digital character appearance, facial/body presentation, speech synchronization and avatar-agent interaction. Human tracking and VTuber performance are additional control modes. |
| Mochi | Character and virtual-robot workbench used to demonstrate and prove reusable runtime capabilities intended for JP01. |
| JP01 | Robot deployment, its hardware configuration and device integration. |
| Aether Studio | Optional shared files, accounts, PDM, revisions and collaboration. |

Digital character creation, skinned-avatar presentation, avatar-agent UX and
VTuber output belong to Avatar. Physical facial mechanisms and live control of
a rig remain Animation work. Both products may author and play performances;
the boundary is the target system, not whether a performance is live or saved.

Existing 2D, tracking, raster and character assets are retained for compatibility
and reuse. This is a scope decision, not a code migration or removal. The user
will create Avatar's repository; it is not registered or released by this update.

## Documents and shared contracts

Keep mechanism documents and character packs distinct, with explicit references:

- A mechanism document owns parts, joints, motion limits and actuator mappings;
  deployment profiles hold hardware-specific calibration and configuration.
- A character pack carries identity, visual assets, supported representations,
  expression/control definitions, clips and optional persona/voice defaults.
- Conversation history, instance memory and credentials belong to the runtime
  instance, outside the reusable character pack.

The portable pack specification is a joint authoring/runtime contract.
JaegerAnimation currently owns the `character/v1` reference loader; Animation's
`pack/v1` still differs. Keep that loader as the initial reference and agree
schema changes with the consuming products. Neither format compatibility nor
export-to-JP01 is established merely by agreeing this ownership.

Animation authors mechanism motion and compatible reusable performances. Avatar
owns digital-character presentation and customization. Mochi and JP01 consume
packs and prove runtime compatibility. Studio may store/version the files;
ordinary local folders remain valid.

A proposed live pose contract can connect these products. Packs/rigs declare
channel names, ranges, units and defaults; adapters map them to each target.
Resolve competing speech, gaze, AI and puppeteer inputs before conflating the
latest pose, and define reset/expiry behavior. Physical outputs still pass
through rig limits, calibration and explicit control ownership. The pose bus
connection is proposed work, not a capability shipped by this documentation.

## Avatar's place in the Jaeger ecosystem — recommended integration

This section records the proposed integration boundary for the new repository.

| Component | Owns |
| --- | --- |
| JaegerOS | Runtime composition, message bus, nodes, supervision and capability contracts. |
| JaegerAgent | Reusable headless agent engine: models, turns, tools, skills and multimodal processing. |
| JaegerAI | Complete general-purpose assistant product: instance management, product policy, memory, automation and interfaces. |
| JaegerAnimation | Reusable display/media playback module and current character-pack loader. It is distinct from Aether Animation's mechanism engine. |
| Aether Avatar | Character selection/customization, rendering, expression and gesture presentation, and the avatar interaction interface. |

Start by connecting Avatar to an existing JaegerAI instance through its versioned
client contract. That instance retains session history, memory, permissions and
task execution; Avatar presents its conversation and activity. The adapter must
qualify streamed speech, interruption, timing and expression events before
claiming support. Visual character selection should not silently switch or clone
the assistant instance or its memory.

A standalone mode could later host JaegerAgent directly through a defined
runtime adapter. That mode must explicitly provide instance storage and policy;
it does not inherit JaegerAI's complete product behavior just by importing the
engine. The first integration should prove one path before supporting both.

Reusable runtime features proven in Mochi should move into their owning Jaeger
modules for JP01 and other consumers. Avatar may use browser/3D renderers while
Mochi/JP01 use raster display renderers; sharing packs and control contracts does
not require identical rendering implementations.

## Current limits and next proof

The Python mechanism engine, formats, headless scene playback and protocol
foundations exist. The web Show and Hardware workspaces are disabled pending
their session bridges. Full hardware qualification, measured-state comparison,
Avatar integration and universal pack interchange are not complete.

The next Animation milestone is one mechanism loaded, posed, keyed, saved and
reopened, then rehearsed and exercised on qualified hardware. Report commanded
and measured state separately. The current framework/CAD/Map release priorities
remain unchanged by this documentation update.
