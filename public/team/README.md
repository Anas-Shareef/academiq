# Leadership & team portraits

This folder is for **approved** portraits only. Until they are supplied, the site
uses neutral illustrated placeholders (never stock or generated identities).

To add a real portrait:

1. Drop the image here, e.g. `public/team/hisham-abdulla.jpg`.
2. Set `photo: "/team/hisham-abdulla.jpg"` on that person in `lib/leadership.ts`.

Recommended crop: portrait orientation, roughly 4:5, at least 1200 × 1500 px.
The carousel uses `object-fit: cover`, so the image re-composes inside the
expanding frame without stretching. No layout changes are needed.
