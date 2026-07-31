# ITM University — Campus Building Cards

Full-stack campus building explorer. All building names, images, coordinates, and descriptions come from the MongoDB API. React never hardcodes building data.

## Stack

- **Backend:** Express + Mongoose (+ in-memory MongoDB for local demo)
- **Frontend:** React + Vite

## Quick start

```bash
npm run install:all
npm run dev:backend   # http://localhost:5000
npm run dev:frontend  # http://localhost:5173
```

Leave `MONGODB_URI` empty to use an in-memory database that auto-seeds 19 dummy buildings. For a real MongoDB:

```bash
cp backend/.env.example backend/.env
# set MONGODB_URI=mongodb://...
npm run seed --prefix backend -- --force
```

## Building images

Each building document has an `image` field:

```json
{
  "name": "Central Library",
  "image": "",
  "coordinates": { "lat": 26.2185, "lng": 78.1828 }
}
```

- Empty `image` → UI shows a 16:9 glassmorphism placeholder (“Paste Building Image Here”)
- Set `image` to a path like `"/images/library.jpg"` after dropping the file in `backend/public/images/`
- No image URLs are hardcoded in React components

## API

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/buildings` | List all buildings |
| `GET` | `/api/buildings/:idOrSlug` | Single building |
| `GET` | `/api/health` | Health check |

Coordinates in the seed data are **dummy placeholders** — replace them with live campus coordinates later.
