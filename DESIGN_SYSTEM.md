# Vishveshvar / Aster

Implemented direction for manual review. The six-arm asterisk connects the flat brand mark, textured character, service heading, ticket and favicon. Use one large character per scene. Keep the arrow, rays and star vector-based.

## Tokens

| Purpose | Value |
| --- | --- |
| Ink / paper | #141414 / #F7F6EB |
| Primary action / identity | #CEFF00 with ink |
| Marker, ticket and ribbon | #FF54B9 with ink |
| Muted text / dark dividers | #BBBCB4 / #FFFFFF36 |
| Local exceptions | #BA166F for emphasized lettering on paper, #4642EB for the Signal Loop print |
| Typeface | Archivo variable 100–900, Latin WOFF2 from Fontsource, local via next/font. SIL OFL 1.1 in app/fonts/OFL.txt |
| Utility labels | System Courier New or monospace, 600, 12–18px, 0.045em tracking |
| Display | Archivo 900 uppercase, line height 0.9, tracking −0.075em. Section size clamp(48px, 8vw, 184px). Work masthead 11.44vw |
| Name | Two optically fitted SVG text lines, 168 units in a 600 × 252 viewBox, −0.078em. Preserve the full accessible name |
| Body | Archivo 450–600, line height 1.36. Controls 16px or larger except compact navigation and stage selectors |
| Layout | 5vw edges, 6vw through 700px. Vertical sections clamp(72px, 10vw, 200px). Use 0.5, 1, 1.5, 2 and 3em internal intervals |
| Timing | cubic-bezier(.2,.8,.2,1), 200ms color, 300–500ms movement, 850ms entrance and 1s mascot flip |

## Composition and input

Use asymmetric 52vw name and 40.5vw character, then break the baseline with a −2.3° ribbon. Alternate full-bleed fields, open type and unframed square prints. At 700px and below, stack the name, role, mascot and action, keep navigation visible and expose the next work at the edge. Stack the ticket through 800px.

Reserve filled pills for primary actions and outlined pills for contact and process selection. Text links change color or underline. Keep native cursors, visible focus and native scrolling. Pointer tilt belongs to the character only. Tap, Enter and Space flip it. Use scroll timelines for ribbon travel and the sticky depth field where supported. Otherwise show the complete static layout. Reduced motion removes animation, transitions, sticky depth and smooth scrolling. The flip becomes an instant state change.

## Essential asset / ASTER-01

Hero right on desktop, between role and work link on mobile. Repeat in the portfolio cover and process miniature. One transparent 1:1 WebP at public/images/aster.webp, 1254 × 1254, generated and encoded locally. Its silhouette turns punctuation into a tactile brand character. Preserve fine alpha edges. Pointer perspective and flip are CSS transforms of a rendered image. There is no model or video dependency.

Generation prompt

> One iconic 3D designer toy mascot cutout for an avant-garde graphic design festival. Square image. A huge fat six-armed ASTERISK glyph * made entirely of incredibly detailed shaggy fluffy electric acid yellow-lime fur (#ceff00), a little wild and tousled, with SIX distinct thick chunky rounded rectangular prongs radiating from a large central hub, soft blunt ends. An exuberant mischievous face on the hub with a pair of very large close-set protruding oval ivory glossy toy eyeballs, very dark oversized shiny black oval pupils looking slightly to the left with white softbox catchlights, a wide joyous curved open black grin with a small bubblegum pink tongue playfully sticking out to one side. No teeth, no nose. Bold fun streetwear mascot not childish. Dynamic tilted pose rolling 14 degrees clockwise in mid air, seen almost straight on in slight three quarter perspective facing left. Ultra premium tactile Cinema4D Octane studio render, rich dimensional shaded fur with fine flyaways and brilliant rim lighting, high contrast. Single object centered fills square edge to edge with minimal safe margin and all six tips visible. Transparent alpha background, no floor, no cast shadow, no type, no outlines, no accessories, no other elements.

All other current artwork is authored in SVG and CSS. The favicon uses the same flat six-arm geometry. Future project covers must depict the actual supplied project. Use a square opaque sRGB WebP in public/images/projects/<id>.webp, with the interface centered and room for edge cropping. No generic image generation is needed for case evidence.

## Phase 2 / Motion

Keep native scrolling and smooth anchor navigation. GSAP matchMedia scopes ScrollTrigger work to motion-enabled devices and reverts on teardown. Work uses a 205svh sticky scene from 960 × 600 with opposing headline and print travel. Smaller viewports and reduced motion get a snap strip. What I Do uses 225svh with a sticky plane above 580px height when motion is enabled. Button selection overrides the scroll caption until toggled off. Keep process diagrams illustrative, retain visible keyboard controls and reserve the ticket tear for local downloads. Mail drafts are never treated as delivery.

## Current motion and atmosphere / Phase 10

Keep browser-native scroll, focus and history. Use sceneScrub from components/motion.ts for scroll-linked artwork and the existing GSAP ticker for synchronized updates. Dark sections share the fixed Atmosphere SVG. Use small paper points, a few muted lime marks and rare pink or lime pixels. Keep the process and inquiry surfaces opaque. Reduced motion retains a still field and manual sticker controls. The supplied footer portrait includes its own die-cut outline. Preserve its alpha and 4:5 proportions. Use short, bounded momentum only on release and keep ordinary page scrolling available between stickers.
