# Spine Teaching Simulators

Built files of browser-based teaching simulators for spine surgery. This repository only serves the web pages; it contains no build tooling.

- **Thoracolumbar Trauma Lab** (`reduction/`, formerly Reduction Simulator 3D), version 4.1.0: classification and posterior reduction of thoracolumbar fractures. Installable on iPad via Safari, Share, "Add to Home Screen"; runs offline after the first visit.
- **10 Steps to TLIF** (`tlif/`), version 0.9: open TLIF L4/5 in ten steps. Home-screen web app, offline after the first visit.
- **10 Steps to C1/2 Fusion** (`c1c2/`), version 0.2: C1/2 fusion after Harms/Goel in ten steps. Home-screen web app, offline after the first visit. This web version contains no clinical images.
- **Locked Facet Reduction** (`facets/`), version 0.3: closed, anterior and posterior reduction of locked facets C5/6. Home-screen web app, offline after the first visit.
- **Mandible Fracture Simulator** (`mandible/`), version 0.2: reduction and osteosynthesis of mandibular fractures (simple fractures and a comminuted body fracture). Single page, everything embedded; not set up as a home-screen app.

Educational concept demonstrators, not for clinical decision-making. Not an AO product.

## Rights

© 2026 Siegmund Lang. All rights reserved. No licence is granted for the simulator code or design.

Third-party parts:

- Anatomy: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). The vertebra surfaces were modified (local frames, smoothing, normalisation, fracture fragments). For the mandible simulator the mandible, teeth, maxillae, zygomatic and temporal bones and masticatory muscles were decimated, the bone below the occlusal plane stretched by 12 %, and fracture fragments cut.
- three.js r149 (reduction) and r147 (TLIF, C1/2, locked facets, mandible), MIT licence.
- IBM Plex Sans and IBM Plex Mono (© IBM Corp.), Archivo (© The Archivo Project Authors), SIL Open Font License 1.1.
