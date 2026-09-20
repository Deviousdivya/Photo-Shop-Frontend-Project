# Photo Gallery

A React + Vite photo gallery that loads 30 images from the [Picsum Photos API](https://picsum.photos/v2/list?limit=30).

## Features

- Responsive photo grid: one column on mobile, two on tablet, and four on desktop
- Live author-name search without additional API calls
- Loading and error states for the photo request
- Favourite photo toggles managed with `useReducer`
- Favourite selections saved in `localStorage` and restored on refresh
- Photo-fetching logic separated into the `useFetchPhotos` custom hook
- `useCallback` for the search handler and `useMemo` for the filtered list

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
```

## Project structure

```text
src/
  hooks/
    useFetchPhotos.js  # Fetches photos and exposes photos, loading, and error
  App.jsx              # Gallery UI, search, and favourites reducer
  index.css            # Tailwind CSS entry point
  main.jsx             # React entry point
```
