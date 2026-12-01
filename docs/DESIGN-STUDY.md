# Design study: how the Studio.Design page is built

Source: `DESIGN__4_.md`, `theme.css`, `variables__1_.css` and the reference video (28 s, 1600×1000).

## The idea
A quiet gray gallery wall (`#eeeeee`) with huge near-black Inter type. All colour comes from the work itself. The UI stays achromatic.

## Five scenes in the video
1. **Hero.** 80px headline top-left. Tiles (a wide image plus a square with a diagonal band) form a 45° staircase that slides up and to the right forever. Small description and dark button bottom-right.
2. **Transition.** The canvas hands over to a black-to-gray gradient with a large title.
3. **Bento cards.** White 8px cards, one wide then pairs. They rise into place as you scroll.
4. **Rows of work.** Three rows of thumbnails sliding sideways in opposite directions, tied to scroll.
5. **People and CTA.** Black-and-white portraits with a short quote, then a black card with a rotated, endlessly moving tile field and text on top.

The header is a blurred gradient that fades out downwards and switches to a light-on-dark look over black areas.

## How each motion is built here
| Scene | File | Technique |
|---|---|---|
| Staircase | `components/Hero.tsx` | 14 tiles share one progress value `t`. Tile `i` sits at step `(i - t) mod 14`. GSAP animates `t` linearly and forever, so tiles wrap far outside the viewport. |
| Card rise | `components/Works.tsx` | `fromTo y:90 → 0`, `scrub: true`, per card |
| Sliding rows | `components/Gallery.tsx` | `xPercent` 0 → -38 (reversed on alternate rows), scrubbed over the section |
| Tile field | `components/Contact.tsx` | Rotated container, rows tween `xPercent` 0 → -50 on repeat |
| Header tone | `Works.tsx`, `Contact.tsx` | ScrollTrigger sets `data-tone` on `<html>` |
| Smooth scroll | `components/SmoothScroll.tsx` | Lenis driving GSAP's ticker |

All motion is off when the visitor prefers reduced motion.

## Tokens
Used as-is from `variables__1_.css` (`app/tokens.css`): colours, type scale, radii (4 / 8 / 12), spacing, and the single shadow (buttons only).
Rules kept: headlines at -0.04em, 8px buttons, 4px tiles, no shadow on cards or tiles, 16px gaps.

`theme.css` (Tailwind v4) is kept in `docs/` but not used. Its `--spacing-24: 24px` style tokens would redefine Tailwind's own spacing scale (`p-24` would become 24px, not 96px), so the site uses plain CSS with variables instead.
