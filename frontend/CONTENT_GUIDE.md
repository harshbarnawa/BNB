# BNB visual content editing

The homepage and inspiration library are content-driven. Add or replace visuals by editing JSON only; the layout, breakpoints, interactions and media rendering are already implemented.

## Homepage

Edit `src/studioContent.json`.

Every media field accepts:

```json
{
  "type": "image",
  "src": "/media/your-image.webp",
  "alt": "A short accessible description",
  "position": "center",
  "fit": "cover"
}
```

- Use `type: "image"` for JPG, PNG, WebP and animated GIF.
- Use `type: "video"` with an MP4 or WebM URL for muted, looping, inline video.
- For video, optionally add `poster: "/media/video-poster.webp"`.
- Put local files in `public/media/` and reference them as `/media/file-name.webp`.
- Remote HTTPS asset URLs also work.
- `position` accepts CSS object-position values such as `center`, `50% 30%`, or `left center`.
- `fit` accepts `cover` or `contain`.

The homepage media slots are:
- `hero.media[0]` and `hero.media[1]`
- `capabilities[n].media`
- `feature.media`
- `projects[n].media`

Text, CTA labels, marquee words, capabilities, projects, process steps and closing headline are also in this JSON file.

## Inspiration feed

Edit `src/galleryContent.json`. Add an object to `concepts`:

```json
{
  "id": "unique-concept-id",
  "serviceId": "business",
  "category": "Business websites",
  "title": "Concept name",
  "subtitle": "Short descriptor",
  "style": "Editorial",
  "mood": "Light",
  "colors": ["#171916", "#d7fa54", "#f7f7f3"],
  "media": {
    "type": "image",
    "src": "/media/concept-preview.webp",
    "alt": "Description of the concept preview"
  },
  "description": "A short explanation of this visual direction."
}
```

Valid service IDs: `business`, `commerce`, `portfolio`, `saas`, `landing`, `custom`.
The `media` object supports the same image, GIF and video fields as the homepage.

Keep every `id` unique. Keep `serviceId` valid so the project enquiry is preselected correctly. The card, responsive grid, filter/search, concept detail modal, palette and enquiry CTA are generated automatically.
