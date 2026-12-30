# BNB Theme Gallery Redesign — Repository Audit & Roadmap

## Repository baseline

- Repository: `harshbarnawa/BNB`
- Baseline: `main` at `9b5f4314348d7975ea586a7895c29790697180e7`
- Working branch: `feat/figma-inspired-theme-gallery`
- Frontend: Create React App (`react-scripts 5`), React 19, React Router 7.
- Current gallery route: `/gallery`, implemented by `GalleryPage.js` + `GalleryFeed.js` and their CSS.
- Gallery content: `galleryData.js` contains 12 first-party concept records, six service categories, style tags, palette, descriptive copy and SVG preview paths.
- Homepage embeds a compact GalleryFeed at `/#gallery`.
- The current card detail experience is an in-page modal in GalleryFeed; current enquiry CTA routes into the Services enquiry with concept reference.
- Existing enquiry component posts to `/api/leads`; packages are fetched from `/api/packages`.

## Existing system boundaries to preserve

- Keep the existing lead/enquiry flow, its service/package selection and backend integration.
- Keep the existing Services, Privacy, Admin Leads and Admin Store routes intact.
- The current store frontend route is `/store` (StorePage) and admin store route `/admin/store`; backend API route families include auth, products, orders, payment, store listings, analytics and service packages. Storefront UI removal/hiding must not delete these backend routes, database models, payment controllers or admin tools.
- Existing visual concepts are explicitly illustrative, not functioning production template demos; retain truthful labeling.
- Main branch is not the working target. Changes are isolated to the feature branch.

## Design direction

Create a Figma Community-inspired discovery gallery without copying its exact UI:
- Neutral white/off-white canvas, dark typography, mint accent `#16B98A`.
- Discovery-first header: prominent search, category filters, visual-style filters, clear active filter state, result count.
- Responsive preview-card grid with strong image previews, metadata hierarchy and understated hover affordances.
- Dedicated template-detail/open experience inspired by the referenced iOS/iPadOS 26 Community file page: large preview area, title/category, concept description, palette, tags, and clear “Use this direction / Request a project” action.
- Preserve accessible semantics, keyboard interaction, reduced-motion preferences, responsive mobile behavior and self-hosted original SVG previews.

## Implementation milestones

1. **Discovery shell:** update GalleryPage navigation/intro and filter hierarchy to a Community-style catalog; add responsive layout.
2. **Card polish:** improve preview cards, metadata and hover/focus treatments while retaining original gallery assets.
3. **Template detail:** upgrade modal into a robust detail view with preview, summary, palette, category/style metadata, close/escape handling and enquiry CTA; consider route-addressable detail if appropriate without breaking existing route.
4. **Homepage integration:** make compact homepage gallery consistent and ensure “See all” links to the full discovery experience.
5. **Enquiry/backend safety:** preserve concept-reference context in enquiry handoff and validate no backend API, database or payment code was changed.
6. **Verification:** run production build, available frontend/backend tests, responsive checks, keyboard/focus checks and route regression checks. Do not merge into main without review.

## Current verification limits

This audit was performed against GitHub source files. A local checkout/browser session is not available in this execution context, so no build, runtime visual inspection or automated test result is claimed. These checks are required before considering the work complete.
