# ITM University — Campus Building Cards

Full-stack campus building explorer. All building names, images, coordinates, and descriptions come from the MongoDB API. React never hardcodes building data.

## Stack

- **Backend:** Express + Mongoose (+ in-memory MongoDB for local demo)
- **Frontend:** React + Vite

## Setup (Windows)

1. Extract the ZIP so you see this structure:

```text
ITM-UNIVERSITY-cursor-building-cards-bae3\
  package.json          ← you must be in THIS folder
  install.bat
  backend\
  frontend\
  scripts\
  README.md
```

2. Open PowerShell **in that folder** (the one that contains `package.json`):

```powershell
dir
```

You should see `package.json`, `backend`, and `frontend`.

3. Install dependencies — pick one:

```powershell
# Option A (easiest on Windows)
.\install.bat

# Option B
npm run install:all

# Option C (manual)
cd backend
npm install
cd ..\frontend
npm install
cd ..
```

4. Start the apps in **two** terminals:

```powershell
npm run dev:backend
```

```powershell
npm run dev:frontend
```

5. Open http://localhost:5173

### If you see `Missing script: "install:all"`

You are in the wrong folder (or an incomplete download). Run:

```powershell
dir package.json
type package.json
```

If `package.json` is missing / has no `install:all`, go up/down one folder until you find the root file that lists `backend` and `frontend`, or re-download the branch ZIP from GitHub.

## Setup (Mac / Linux)

```bash
npm run install:all
npm run dev:backend   # terminal 1 — http://localhost:5000
npm run dev:frontend  # terminal 2 — http://localhost:5173
```

## Real MongoDB (optional)

Leave `MONGODB_URI` empty to use an in-memory database that auto-seeds 19 dummy buildings.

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
