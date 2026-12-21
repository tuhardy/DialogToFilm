---
version: 1
slug: "web-src-app-tsx"
primary_target: "web/src/App.tsx"
related_targets: ["src/remotion/ConversationComposition.tsx"]
---

# Revised chat surface

Scope: simplified conversation video and local workbench. Mode: Operate. The user explicitly downgraded the exact screenshot reproduction: preserve only the familiar chat structure, simplify it, and make it slightly cartoon-like and refined.

## Direction contract

THESIS: A small, friendly conversation page that feels immediately recognizable without copying ChatGPT chrome or becoming a themed video template.

OWN-WORLD: White and very light neutral surfaces, pale blue user bubbles, lavender assistant accents, rounded 16–24px shapes and soft structural shadows. Simple assistant avatar, no metrics, no registration marks, no dark green, no dense history or promotional controls.

STORY: The viewer sees a real conversation unfold token by token. User messages sit right in soft blue bubbles; assistant answers expand naturally at full width with readable Markdown and code. The page follows the newest content smoothly.

FIRST VIEWPORT: A slim 264px pastel sidebar with a generic AI identity, new-chat action, three navigation rows and three recent items. A small top bar, one centered 760px conversation column, and a floating rounded composer. Only useful controls remain. At 1920×1080 the conversation stays central and readable; narrow screens collapse the sidebar.

FORM: seed: none (pinned). The user said: “页面精简一点，只需要参考这个页面，不是完全复刻，做的稍微卡通精巧一点”. Code-led revised build, not a pixel clone.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
