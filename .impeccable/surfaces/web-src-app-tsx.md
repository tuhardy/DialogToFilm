---
version: 1
slug: "web-src-app-tsx"
primary_target: "web/src/App.tsx"
related_targets: ["src/remotion/ConversationComposition.tsx"]
---

# Workbench surface

Scope: local single-page conversation-to-video workbench. Mode: Operate. Audience: personal/internal users turning an existing AI conversation into a readable MP4 without a timeline editor. Primary flow: paste/upload, choose message range and playback options, preview, export. Important states: empty, parse error, soft-duration warning, ready, rendering, failure and cancelled. Constraint: familiar web controls, 1080p preview, local/offline, desktop-first with a usable narrow layout.

## Direction contract

THESIS: A quiet registration desk for conversations: every message is accounted for, and the current reading block is unmistakable without turning the workbench into a timeline editor.

OWN-WORLD: Matte deep green surfaces, cool off-white type, oxidized green for current/primary states and amber only for warnings. Compact sans UI, monospaced measurements and code. Specimen-style message numbers and restrained corner registration marks appear only on the active content block.

STORY: The user pastes a conversation, immediately sees parse status and estimated duration, adjusts range and speed, watches the same composition that will render, then exports locally. Errors always name recovery.

FIRST VIEWPORT: A 56px top bar holds product identity and offline/local status. Below, a three-column workbench uses a 360px input column, fluid centered 16:9 preview and 300px settings column with 16px gutters. Export sits directly under the preview with render status. Narrow layouts stack preview first, then input and settings; no horizontal page scroll.

FORM: Assigned grounded direction, position 5 of 7; seed:8513379bda3583f2. Code-led build. The signature interaction is the active block’s registration frame moving deterministically with the shared timeline.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
