# Leadership & team portraits

The leadership portraits in this folder are **real, approved photographs** of the
AcademIQ founder and co-founders. The original photo backgrounds have been
removed from the image assets themselves (transparent alpha, not a CSS trick).

| File | Person | Portrait theme |
| --- | --- | --- |
| `hisham-abdulla.webp` | Hisham Abdulla — Founder | ice-blue / electric-blue architectural |
| `luqman.webp` | Luqman — Co-founder | pale cyan into navy |
| `diyana.webp` | Diyana — Co-founder | pale violet with ice-blue and cyan |

## Technical details

- Transparent **WebP**, 1000 × 1250 px (4:5), under 100 KB each.
- Cropped head-and-upper-body with a consistent face scale, head-top line and
  eye line across the three portraits (U²-Net human segmentation + YuNet face
  alignment). Faces, skin tone, hair, clothing and proportions are preserved;
  the only pixel operation on the subject is a light unsharp mask after resize.
- Themed backgrounds are CSS gradient + SVG linework layers drawn *behind* the
  cut-out in `components/leadership/SpotlightPortrait.tsx`, so nothing is ever
  painted over a face. The gradient, patterns, light and floor re-compose with
  `object-fit: cover` as the Spotlight carousel resizes the card.
- Both the About carousel and the homepage preview reuse these same assets.

## Core Team

Core Team portraits are still neutral illustrated placeholders
(`components/ui/Avatar.tsx`) until approved photographs are supplied. To use a
real photo, add it here and set `photo: "/team/filename.webp"` on that person in
`lib/leadership.ts`.

Recommended crop for new portraits: head-and-shoulders, roughly 4:5, at least
1200 × 1500 px, with a plain background that can be removed cleanly.
