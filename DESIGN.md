# DESIGN.md (Yeba Teo Personal Portfolio)

## Design Read
Reading this as: continuous single-flow life-journey and project portfolio for hiring managers, engineering leads, and collaborators in Jakarta and abroad, using an Apple-inspired floating Liquid Glass bottom navigation dock with zero top navbar, dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.

## Information Architecture (One Continuous Flow + Project Detail)
- **Zero Top Navbar:** The page opens directly onto the editorial masthead with no fixed chrome blocking the top edge.
- **Single Unbroken Chronological Flow (`2019` to `2026` to `Today`):**
  1. `#story`: Minimal masthead, 4:5 portrait placeholder, and 4-column hairline fact ledger.
  2. Chapters `01` to `03`: SMAN 54 & ROHKRIS (2019 to 2022) -> Universitas Bunda Mulia & JPCC (2022 to 2026) -> Timedoor Academy (Nov 2024 to Present).
  3. `#projects` (Chapters `04` and `05`): Technofest 2025 (**01 RECYKUY**) -> Apple Developer Academy 2026 (**02 JUXTAPOSE!**, **03 HAPBEEP**, **04 PADAM**, **05 BEBADUY**). Every project appears right inside the chapter it was built as a clickable menu row that opens its dedicated Project Detail view (`#project/<id>`).
  4. `#skills`: Dense 4-row typographic toolkit index.
  5. `#contact`: Request full CV by email, Copy email address, LinkedIn, GitHub, with generous bottom padding (`pb-32`) so content never hides behind the bottom dock.
- **Floating Apple Liquid Glass Bottom Dock:** Single floating translucent capsule (`Story`, `Projects`, `Skills`, `Contact`) paired with a detached glass action button (`Theme & CV` popover switching `Light | Dark | Matrix`, `Pause/Resume Matrix rain`, and `Request full CV`). Glassmorphism is strictly capped to this single floating dock layer (R-10) per explicit user direction (R-37).

## Color System (Verified WCAG AA)
- **Light (Warm Paper):** `--bg: #F7F4EE`, `--ink: #191815` (16.17:1), `--ink-secondary: #45423B` (9.13:1), `--ink-muted: #5C5850` (6.45:1), `--accent: #A33B20` (5.97:1), `--border-ui: #878176` (3.52:1).
- **Dark (Warm Charcoal):** `--bg: #121110`, `--ink: #F2EFE8` (16.43:1), `--ink-secondary: #C8C3B8` (10.74:1), `--ink-muted: #A29C91` (6.92:1), `--accent: #EC8266` (7.14:1), `--border-ui: #6E6A62` (3.50:1).
- **Matrix (Comparison Theme):** `--bg: #050906`, `--ink: #DCF7E3` (17.61:1), `--ink-secondary: #9ECFB0` (11.45:1), `--ink-muted: #78B58D` (8.39:1), `--accent: #4AE383` (12.03:1), `--border-ui: #3D915D` (5.16:1), paired with `IBM Plex Mono`, throttled digital rain `<canvas>`, and Pause/Resume rain control (R-39).

## Purpose-Gate Decisions (R-31 One-Line Reasons)
- **No Top Navbar + Bottom Liquid Glass Dock:** Keeps the reading canvas unobstructed at the top while providing thumb-reachable iOS-style navigation across desktop and mobile.
- **Single Chronological Flow:** Eliminates backward time jumps and duplicated CV sections by placing every clickable project menu item inside the year it was shipped.
- **Photo Placeholders:** Honest architectural image frames with explicit `public/assets/` file paths and a native local browser preview button let Yeba test real screenshots immediately.
