# Hybrid design Drawing envelopes

The canonical portable workspace now retains CAD Drawing entries (`drawings`) by
ID, name and Drawing document. CAD owns authoring validation and geometry; this
codec preserves the document and checks its version and identity. Graph schema 3
is emitted whenever live or recycled drawings exist. Previous readers refuse it
rather than silently discarding drawings. Existing graphs without drawings retain
their schema 1/2 encoding. Parts and assemblies keep their existing identities.

The CAD product packages this codec in its independently released worker. Updating
this source does not deploy or restart Animation or Studio.
