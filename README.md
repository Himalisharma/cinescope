# Movie Finder (React + Vite + Tailwind)

Modern movie/series search app using the OMDb API.

## Quick Start
1. Create `.env` in the project root:
   ```
   VITE_OMDB_KEY=your_api_key_here
   ```
2. Install & run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the URL printed by Vite (usually http://localhost:5173).

## Tech
- React 18 + Vite 5
- TailwindCSS 3
- Axios
- OMDb API

## Features
- Debounced search
- Responsive card grid
- Dark UI with hover effects
- Loading state and empty state

## Customize
- Edit colors in `index.css` or Tailwind classes.
- Improve cards in `src/components/MovieCard.jsx`.
- Add favorites with `localStorage`.