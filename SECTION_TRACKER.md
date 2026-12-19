# Section tracker

| Phase | State |
| --- | --- |
| 0 / Initialization | Complete. Next.js 16.5.1 App Router and React 19.3.1 configuration retained |
| 1 / Creative foundation | Implemented for owner preview. Initial static checks and one production build passed. Browser layout, console and input checks pending |

| Section | Implementation | Open item |
| --- | --- | --- |
| Navigation | Anchors, brand and contact | Manual preview |
| Hero | Player 01 / Creative Mode, original portrait with isolated eye sprites and reversible transition | Review composition on devices |
| Selected work | Counter-scrolling exhibition, touch rail, work index and interactive cases | Owner project records |
| About | Scroll-driven editorial statement | Owner copy review |
| Skills | Sequential camera journey with six capability groups and an introductory heading | Confirm skills and scope |
| Strategy | One Type Press demo with four interactive stages | Owner review |
| Services | Four selectable service prints and linked ticket options | Confirm offers |
| Experience and education | Typed records and empty state | Verified timeline |
| Résumé and certifications | Conditional links and empty state | Documents and URLs |
| Inquiry | Synchronized ticket, mail draft and secondary download | Delivery requires sending in an email app |
| Footer | Draggable stickers, invitation, links and staggered name | Manual preview |

## Phase 2 / Reference interactions

Implemented with GSAP 3.15.1 and ScrollTrigger. TypeScript and lint passed. Manual device review pending. No new hero asset, theme, or framework configuration changes. No production build or browser automation in this phase.

Project entries in data/portfolio.ts use unique slugs. All appear in the work index. Set featured to true to include a preview in the moving strip. For new external projects use genuine square covers at public/images/projects/<slug>.webp and original case captures at public/images/projects/<slug>-01.webp with accurate dimensions and alt text. The current three entries render their own artwork and need no screenshots.

## Phase 3 / What I Do and How I Build

Implemented for manual preview. The projected title and guide use one reversible GSAP playhead. No counters or caption bar. Reduced motion and short windows use a readable sequence in normal flow. Estimated focal bounds checked at 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. Browser motion and touch behavior await manual review.

Type Press is an illustrative adaptation of the existing poster study. Stage content lives in data/processStudio.ts and capabilities in data/skillsSpace.ts. The demonstration carries text, layout and weight between stages. Four transparent 256px stage objects live in public/images/process/. No new packages.

## Phase 4 / About, freelance services and footer

The provisional statement and service records live in data/portfolio.ts. About uses reversible word emphasis on paper with no pin. Each service action selects its matching radio before navigating to the existing ticket. Mail drafting and download behavior are unchanged.

All new artwork is original inline SVG with transparent backgrounds. No separate image files or additional dependencies are required.

| Source | Artwork and viewBox | Placement and motion |
| --- | --- | --- |
| components/About.tsx | Marker underline, 120 × 16 | Draws beneath “feel” during reading |
| components/Services.tsx | Editorial print, audio controls, connected data and orbital linework, 500 × 400 each | Masked transitions on a shared tilting print with a repositioned asterisk |
| components/Footer.tsx | Undo key, smile, code oval, pixel spark and shipping stamp, 200 × 200 each | Confined to the strip above the name. Drag, arrow keys and tap to rotate. First three on narrow screens. Static under reduced motion |

TypeScript and ESLint passed. The local page returned HTTP 200 with matching anchor and inquiry targets. Rendered layout, touch input and animation timing await manual review. No résumé or verified profile links supplied.

## Phase 5 / Player 01

The neutral pose is public/images/pixel-hero-256.png. The transparent overlay public/images/hero-character/expressions.png is 1280 × 320, one row of five 256 × 320 cells. Left to right, look left, look right, half blink, closed, wink. Neutral hides the overlay. The blink sequence is half (45 ms), closed (85 ms), half (45 ms), then neutral or the current gaze. Idle intervals vary from 3.8 to 6.2 seconds. Click, tap, Enter or Space triggers one 325 ms wink. Motion pauses offscreen. Reduced motion keeps the still portrait and navigation.

Hero-specific GSAP scroll choreography uses the existing space before Work. The furry asterisk and its other uses are retained. Static checks, sprite registration and local HTTP responses verified. Rendered appearance and device interaction await owner preview.

## Phase 6 / Hero performance

The original portrait and expression atlas now drive a native-resolution canvas. The head pivots at the neck, the eyes move with it, the jacket rises at the shoulders and both pulls swing independently. The waist stays anchored. The static PNG remains the fallback. A single reversible GSAP sequence ties the gaze, push-in, pixel wipe and ribbon angle together before the work exhibition. No added pin or project dependencies.

TypeScript and scoped ESLint passed. Inspected neutral, left, right and wink poses rendered offscreen. Checked ribbon coverage mathematically at widths from 360 to 1920. Live browser timing and touch review pending.

## Phase 7 / Mobile hero

Touch and pen presses steer the gaze, head and jacket pulls. A tap winks. A sideways drag steers without triggering a wink. Vertical gestures and pinch zoom stay native. On phones the portrait holds longer, moves toward the centre, then resolves through a 16-column wipe into the pink ribbon. The invisible portrait pauses while dissolved. Desktop composition and downstream sections are unchanged.

TypeScript and scoped lint passed. Synthetic pointer tests covered taps, steering, vertical cancellation, capture loss, multiple contacts, keyboard activation and listener cleanup. Layout estimates covered 360–430px phones. Physical-device rendering and gesture feel remain unverified.

## Phase 8 / The Living V

Only the first V in Hero.tsx changes. LivingV.tsx keeps the original SVG VISH text and its advance widths, hiding the initial glyph once the plate loads. The heading retains its full accessible name. The first group and second text use the existing Player.tsx scroll choreography. The 600 × 252 viewBox scales both together. Archivo 900 at 168 units has a 115.6-unit cap height. The visible sculpture extends from approximately y=2.4 to 119.7 against a baseline of 119.

| Asset | Origin and format | Placement and motion |
| --- | --- | --- |
| public/images/V.webp | Supplied 1280 × 1280 transparent WebP, unchanged | Source for the first letter only. Static and excluded from page requests. |
| public/images/hero/living-v.webp | Generated pixel-art edit with empty rails, encoded as 640 × 640 transparent WebP, 115,000 bytes | LivingV.tsx SVG image in the first line. Static plate also used for reduced motion. Keep transparent padding for path alignment. |
| components/LivingV.tsx | Authored inline transparent SVG, 1254 × 1254 plate coordinates, 52-unit chrome disc with highlights and shadow | Three instances on two paths, clipped at the architecture. GSAP repeats every 5.4 seconds with a mouse hover boost to 1.65×. Static positions under reduced motion. Pauses offscreen and when hidden. |
| components/Pixels.module.css | Authored transparent CSS shapes | Hero work link spark at 0.68em square for 360ms and Works previous/next arrows at 18 × 14px for 320ms. One shot per interaction. |
| components/Process.module.css | Authored transparent CSS shape | Selected brief and layout choice in ProjectStudio, 0.85 × 1em at 1.25em type size. Single 320ms stamp. |

The original character and second line remain unchanged. No new packages, video or canvas. TypeScript, scoped ESLint and CSS parsing passed. Both ends of both routes tested fully hidden with a 33-unit probe. Browser rendering, optical spacing, loop feel and touch behavior await owner preview.

## Phase 9 / Mobile Living V

At 700px and below the first V widens by 5.6% and grows 1.8% taller. The foot stays at y=119 in the headline viewBox. The larger chrome marbles compensate for horizontal compression, with adjusted centre paths and stronger rim contrast. Breakpoint changes preserve the loop phase. Desktop artwork, paths, timing and surrounding sections are unchanged.

TypeScript, scoped lint and CSS parsing passed. Calculated baseline deviation was under 0.02 CSS pixels at 320, 360, 390, 430 and 700px. Both ends of each mobile route were fully masked in the geometry check. Actual phone rendering and perceived motion remain for manual review.

## Phase 10 / Global interaction polish

Native document scrolling and anchor history stay in place. ScrollTrigger scenes use 0.22s interpolation on desktop and 0.14s for coarse input or narrow screens. Atmosphere batches height changes, while Skills coalesces camera updates and keeps one active caption. Works reads a single carousel stride. The portrait shares the GSAP ticker while visible. Living V samples each route at layout changes. The CTA directs the portrait gaze and a wink nudges the original arrow.

The shared fixed SVG sits behind the dark sections. Five paths across three depths carry deterministic points. No background drawing loop is active at rest. The lime process and paper ticket backgrounds remain opaque. Reduced motion keeps a static field.

The supplied transparent portrait is preserved byte for byte in public/images/stickers/vishveshvar-sticker.webp (1120 × 1400, 191024 bytes). Footer uses six stickers on both layouts. Touch and mouse dragging use pointer capture, bounded translation, a 32px maximum coast per axis and a 230ms settle. Reduced motion skips momentum and the entrance. Keyboard position and turn controls remain available. No new dependencies.

TypeScript, scoped ESLint and CSS parsing passed. Synthetic checks covered pointer movement, bounds, taps, cancellation and keyboard nudging. Seeded SVG counts were 41 at 390 × 844 and 196 at 1440 × 900. Owner preview remains pending for visual balance, physical touch behavior, scroll transitions and runtime performance.
