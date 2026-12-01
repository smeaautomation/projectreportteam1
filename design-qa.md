# Design QA — Timeline marker and deadline spacing

- Source visual truth:
  - `C:\Users\2994\AppData\Local\Temp\codex-clipboard-fad64e87-285a-4744-a76e-62529dd98bc5.png`
  - `C:\Users\2994\AppData\Local\Temp\codex-clipboard-0dd5a144-a44b-4ed5-9be4-7280b43378c6.png`
- Implementation screenshot path: live ChatGPT in-app Browser capture for `http://127.0.0.1:4190/#dashboard-app` (browser-session capture; not separately persisted)
- Viewport: 1265 × 744 px
- Source pixels: 652 × 106 px (timeline markers) and 375 × 188 px (deadline/arrow crop)
- Implementation pixels: 1265 × 744 px; desktop CSS layout with the app's existing 85% density rule
- State: Timeline workspace, latest shared snapshot, filtered to `Final UAT Web Asuransi Ritel` for the 7 December 2026 deadline case

## Full-view comparison evidence

The rendered timeline preserves the existing page hierarchy, typography, palette, line treatment, row density, and labels. The deadline remains fully contained in its gold boundary and the central timeline rail flexes to reserve the adjacent editor action column.

## Focused comparison evidence

- Completed markers use a 50%/50% positioned glyph with a matching negative translation, centering the check in both axes.
- The deadline column has an explicit desktop minimum, stretches within its grid cell, and centers its icon/date content.
- The rail's middle track uses `minmax(0, 1fr)`, allowing it to shrink before the deadline or editor arrow can overlap.

## Findings

No remaining P0, P1, or P2 mismatch was visible in the checked desktop state.

## Comparison history

1. Initial reference finding: the check glyph was visually off-center and the editor arrow overlapped the date.
2. Fix: centered the pseudo-element from its true midpoint; reserved deadline width; made the middle rail flexible.
3. Post-fix evidence: the local browser capture shows the 7 December 2026 deadline unobstructed and the completed markers centered in the full timeline view.

## Required fidelity surfaces

- Fonts and typography: unchanged from the existing Segoe UI/Material Symbols system.
- Spacing and layout rhythm: only timeline/deadline track sizing changed; surrounding rhythm is preserved.
- Colors and visual tokens: unchanged.
- Image and icon fidelity: existing Material Symbols icons retained; no replacement assets introduced.
- Copy and content: unchanged; latest shared snapshot is used for verification.

## Primary interactions and console

- Timeline tab opened successfully.
- Search filtering isolated the target project successfully.
- No broken interaction was observed in the checked flow.

## Follow-up polish

None required for the requested alignment change.

final result: passed
