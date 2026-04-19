# Grafterr Landing Page

Grafterr landing page built for the React assessment using React 18, Vite, and CSS Modules.

## Chosen Stack

- React 18
- Vite
- CSS Modules with shared CSS variables

## Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Approach

The page is split into reusable section and UI components. Content is loaded from a local JSON file in `public/content.json` through `src/services/api.js`, which simulates a delayed API response between 1000ms and 1500ms.

Two custom hooks organize the logic:

- `useContent(fetchFn)` handles loading, success, error, and retry states.
- `useCarousel(totalItems, itemsPerView)` handles previous/next movement, boundaries, and touch swipe support.

The hero and features sections both render skeleton placeholders while data is loading and show retry actions if data loading fails.

## Notes

- The implementation uses local SVG assets in `public/images` for the logo and product visuals.
- Inter is loaded from Google Fonts to stay aligned with the design direction described in the brief.
- A live deployment URL and screenshot comparisons should be added before final submission.
