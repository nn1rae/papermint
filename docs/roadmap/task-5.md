# Task 5 — Make the complete desk comfortable to use

**Goal** — The player should struggle with the evidence. The controls should feel familiar after one case. Preserve the paper, light, sound and character of the room.

- [x] **5A · Baseline.** Reproduce problems before changing the interface. Check 320 × 568, 390 × 844 and 1280 × 720, Chrome and WebKit, touch, pointer, keyboard alone, larger text, reduced motion, low graphics, sound off and both light settings. Include rotation, zoom and a phone keyboard where available. Track failures by screen, input and size. Distinguish emulation from real hardware.
- [ ] **5B · Investigation.** Finish a quick case by touch and again by keyboard alone. In a full case inspect a wide table and diagram, pin and unpin, request evidence, interview someone, present a pin, organise the board, make and edit two findings with a long proof list, choose conditions and file. Check slot costs, unsaved drafts, scroll position and focus after returning from each step.
- [ ] **5C · Beyond the desk.** Follow committee feedback to the marked evidence, open a client email while working, dismiss it, resume a review from the register, cite evidence, file and revisit a reply. Test a full inbox, returning clients, a new investigation, a replay version, a case link, export and backup restore. Include any other player paths added on this branch. Check play without unlocking tools and again with a mature career.
- [ ] **5D · Fix and verify.** Resolve clipped or obscured actions, accidental taps, lost position, unreadable text and unwanted horizontal page scrolling. Keep wide papers scrollable in their own area. Check contrast, visible focus, tab order, Escape, dialog focus return, names, status announcements and alternatives to drag and hover. Use short regression tests for the most consequential failures. Check input responsiveness and opening download size against the baseline. Preserve intentional animation and audio when enabled.
- [ ] **5E · Final playthrough.** Play from a fresh profile and a restored older career. Check that a newcomer can discover how to pin, cite, file and leave a review for later without answer hints. If a genuine first-time player is available, record where they hesitated without coaching them. Label simulated checks honestly. Complete the common final checks, list remaining limitations and leave release to the user.

**Start with** `tests/e2e/accessibility.spec.ts`, `hover.spec.ts`, `realCase.spec.ts`, `findings.spec.ts`, `remediation.spec.ts`, `savedProgress.spec.ts`, `src/styles/`, `src/components/useCardDialog.ts` and `useScreenFocus.ts`.

## 5A Baseline (revision `2f16848`, before UI changes)

### Coverage and hardware status
- **Emulated / headless checks run**: Desktop Chrome (`channel: 'chrome'`) and WebKit across `320 × 568`, `390 × 844` (and WebKit `iPhone 13` profile), `1280 × 720`, rotated phone landscapes (`568 × 320`, `844 × 390`), 150% and 200% desktop zoom equivalents (`853 × 480`, `640 × 360`), simulated half-height phone keyboard (`320 × 284`, `390 × 422`), touch (`hasTouch`, `isMobile`), pointer, keyboard alone (`Tab` / `Alt+Tab` on WebKit, `Escape`, `Enter`, arrows), `largeText`, `reduceMotion` + `prefers-reduced-motion: reduce`, `lowGraphics`, `soundOn: false`, and both light settings (`morning`, `evening`).
- **Not verified on real hardware**: Real iOS Safari / Android Chrome virtual keyboard `visualViewport` resize and dynamic `dvh` address bar, real pinch-zoom / overscroll, physical touch ergonomics, OS screen readers (VoiceOver / NVDA / TalkBack), and low-end mobile GPU/audio thermals.

### Baseline metrics (for 5D comparison)
- **Opening download (`dist/index.html` linked assets)**: JS `1,194,109` B raw / `480,006` B gzip; CSS `211,954` B raw / `54,498` B gzip; total `1,406,063` B raw / `534,504` B gzip.
- **Input responsiveness (click → 2nd rAF, `1280 × 720` default, quick case `short01`)**:
  - Chrome: open doc `273 ms`, pin line `282 ms`, Board tab `60 ms`, Report tab `66 ms`.
  - WebKit: open doc `362 ms`, pin line `289 ms`, Board tab `102 ms`, Report tab `97 ms`.
- **Existing checks**: `accessibility.spec.ts` `9/9` Chrome, `9/9` WebKit desktop, `9/9` WebKit iPhone 13; `hover.spec.ts` `1/1` Chrome and `1/1` WebKit desktop (touch-only `webkit-phone` intentionally disables hover lift via `@media (hover: hover)`). Zero console/page errors across all 20 matrix scenarios.

### Tracked failures

| ID | Screen | Browser | Size / setting | Input | Observed failure |
| --- | --- | --- | --- | --- | --- |
| **B1** | `DocumentSheet` (brief, policy, orgchart, register, diagram, compare) | Chrome, WebKit | `320 × 568` (+`largeText`), `390 × 844` (+`largeText`), `640 × 360` (200% zoom) | Touch, pointer, keyboard | `.sheet-backdrop` and `.white-sheet` overflow horizontally: `doc-01` brief `+73 px` at `320 × 568`, `+113 px` at `320 × 568` `largeText`, `+3 px` / `+43 px` at `390 × 844` default/`largeText`; `doc-03` policy `+29 px` at `320 × 568` `largeText`; 6 docs (`+14` to `+36 px`) at `640 × 360` where `@container (min-width: 561px)` negative margin `-var(--margin)` collides with `@media (max-width: 680px)` `20 px` padding. |
| **B2** | `IntakeTray` | Chrome, WebKit | `320 × 568` (default WebKit; `largeText` both) | Touch, pointer | Form paper and `Pass this file` clip past right edge: `+65 px` (`385/320`) in Chrome `largeText`; `+11 px` (`331/320`) default and `+5 px` (`325/320`) `largeText` in WebKit. |
| **B3** | Header `More` menu (`#header-menu`) | WebKit (Escape); Chrome + WebKit (outside click) | All widths `≤ 1159 px` (`320–844`, `640 × 360`) | Keyboard, pointer, touch | In WebKit, clicking/tapping `More` does not focus it, so `Escape` never closes `#header-menu` (`onKeyDown` is scoped to `.header-utilities`). In both browsers, clicking/tapping outside `#header-menu` leaves it stuck open over the desk. |
| **B4** | `EmailBar` (`.aftermath-bar`) | Chrome, WebKit | `320 × 284`, `390 × 422` (simulated phone keyboard), short landscape | Touch, pointer | Fixed bottom bar is `178 px` (`63%` of `284 px`) at `320 × 284` and `153 px` (`36%`) at `390 × 422` with `scroll-padding-bottom: auto`, leaving a `41 px` strip below `.app-header` and intercepting clicks on desk papers and `Request file` buttons after scroll-into-view. |
| **B5** | `DeskTools` (`#file-search`) | WebKit | `320 × 284`, `390 × 422` (simulated phone keyboard) | Touch, keyboard | Focusing `#file-search` leaves it obscured behind the sticky `53 px` `.app-header` (`top: -45 px` at `320 × 284`; `top: 33 px` at `390 × 422`). |
| **B6** | `SettingsDialog`, `AboutDialog` | Chrome, WebKit | `568 × 320` (landscape), `640 × 360` (200% zoom) | Touch, pointer, keyboard | Entire dialog scrolls (`scrollH` `1150 px` / `630 px` in `292 px` viewport) with no sticky footer, pushing `Close` far below the fold (`y=1138` / `618`), unlike `ShareCase` and `EmailDialog`. |
| **B7** | Touch targets across `ClientRegister`, `DocumentSheet`, `SettingsDialog`, Header, `EvidenceBoard` | WebKit (`<select>`); Chrome + WebKit (others) | `320 × 568`, `390 × 844`, landscape | Touch | Native `<select>` in WebKit renders `25–28 px` tall (`Filter risk register`, `Side by side…`); Settings checkboxes are `32 × 32 px`; header `Drink some tea` is `24 × 24 px` beside `38–39 px`-wide `Desk` tab at `320 px`; Board `Clear` is `33 × 44 px` beside `Write a finding`; diagram flow `<g>` targets are `24 px` tall; inline skip/external links are `20–23 px` tall. |
| **B8** | Inline `.glossary-term` (`DocumentSheet`, `FindingPage`, `DebriefScreen`) | Chrome, WebKit | All sizes | Keyboard, touch | Marked terms use non-focusable `<span>` with `pointerover`-only `GlossaryTip`; keyboard users cannot open inline definitions, and tapping a term inside a pinnable line on touch toggles the pin instead (`Terms` dialog is the only fallback). |

### Baseline passes (preserve through 5B–5D)
- `soundOn: false` disables volume/ambience/voice toggles and creates `0` `AudioContext`s in Chrome and WebKit.
- `lowGraphics` and `reduceMotion` toggle cleanly, hide `.uv-desk`/`.desk-light`, and preserve instant jumps / non-counting score.
- Daylight (`morning`) and lamplight (`evening`) contrast stays ≥ 7:1 on checked desk, tab, slip, interview and report controls.
- All checked mobile text inputs/selects/textareas use `font-size ≥ 16 px` (no iOS auto-zoom trigger found).
- `Escape` closes dialogs and returns focus to opener (`SettingsDialog`, `AboutDialog`, `BriefDialog`, `GlossaryDialog`, `DocumentSheet`, `ClientRegister`); nested `ConfirmDialog` over `DocumentSheet` keeps the sheet open on `Escape`; `Shift+Tab` stays clear of `.app-header` at `1280 × 720` and `320 × 568` `largeText`; `853 × 480` (150% zoom) has zero overflow.
