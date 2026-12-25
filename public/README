# Image folders

```
public/images/
├── brand/            logo.png  (header, footer)
├── backgrounds/
│   ├── hero/         slide-1.jpg, slide-2.jpg, slide-3.jpg  → home page slider
│   └── sections/     about-story.jpg, donation-success.jpg, spare-background.jpg (unused)
├── cards/
│   ├── programs/     one image per program card (named after the program)
│   ├── stories/      amara.jpg, blessing.jpg, faith.jpg
│   └── pages/        home-intro.jpg, donate.jpg
├── people/           founder.jpg, co-founder.jpg (not shown on any page right now)
└── gallery/          ← ONLY photos for the Gallery page
    ├── food-medical-supplies/
    ├── clean-water-sanitation/
    ├── educational-support-scholarships/
    └── disaster-relief/
```

## Swap a background or card image
Replace the file with a new one **using the same file name** (JPG, about 2000px wide
for backgrounds, 1400px for cards). Nothing else to edit.
To point a slot at a different file name, change its path in `lib/images.ts`.

## Add photos to the Gallery
1. Drop the photos into the folder of the program they belong to.
2. Rebuild / redeploy (`npm run build`). The Gallery page, home preview and
   Impact page update automatically.

- Photos are sorted by program, then by file name (prefix with 01-, 02- to control order).
- The caption comes from the file name: `borehole-opening.jpg` → "Borehole opening".
  For custom captions add a `captions.json` in that folder:
  `{ "borehole-opening.jpg": "Opening the new borehole at Dadin Kowa" }`
- The Gallery shows every photo in these folders and nothing from anywhere else.
  (If the exact same file is placed in two gallery folders it appears once.)
- To show a background/card photo in the Gallery, put a copy in a gallery folder.
- Accepted: .jpg .jpeg .png .webp .avif. Keep each under ~500 KB for fast loading.
