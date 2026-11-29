# SHUBHARAMBH Events

**All Your Services at One Place**

The official website project for SHUBHARAMBH Events, an upcoming (2027) Indian event management company. It covers traditional ceremonies, poojas, weddings, college and cultural events, corporate events, decoration, catering and event staffing.

The project has two completely separate applications:

| Folder      | What it is                                                         | Runs on |
| ----------- | ------------------------------------------------------------------ | ------- |
| `frontend/` | Customer-facing website (React, Vite, Tailwind CSS, Framer Motion)  | `http://localhost:5173` |
| `backend/`  | REST API (Node.js, Express, MongoDB/Mongoose, JWT)                  | `http://localhost:5000/api` |
| `docs/`     | Setup, API, structure and roadmap documentation                    | — |

The frontend **runs on its own with mock data**, so you don't need the backend to see or edit the website.

---

## Quick start (frontend only, no backend needed)

Requirements: **Node.js 18.17 or newer** (Node 20 LTS or 22 recommended).

```bash
cd frontend
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev
```

Open http://localhost:5173. With `VITE_USE_MOCK_API=true` (the default), forms are simulated and data comes from `frontend/src/data/`.

## Running the full stack

You also need **MongoDB**, either installed locally or a free MongoDB Atlas cluster.

```bash
# Terminal 1 — backend
cd backend
npm install
cp .env.example .env        # then edit MONGODB_URI and JWT_SECRET
npm run seed                # loads services, packages, gallery, testimonials
npm run create-admin        # optional: needs ADMIN_* values in .env
npm run dev                 # http://localhost:5000/api/health

# Terminal 2 — frontend
cd frontend
# in frontend/.env set:  VITE_USE_MOCK_API=false
npm run dev
```

The step-by-step guide is in [`docs/SETUP_GUIDE.md`](docs/SETUP_GUIDE.md).

## Commands

| Where      | Command                 | Purpose |
| ---------- | ----------------------- | ------- |
| frontend   | `npm run dev`           | Development server with hot reload |
| frontend   | `npm run build`         | Production build to `frontend/dist` |
| frontend   | `npm run preview`       | Serve the production build locally |
| backend    | `npm run dev`           | API with auto-restart (nodemon) |
| backend    | `npm start`             | API in production mode |
| backend    | `npm run seed`          | Insert/update website content (`-- --reset` to replace) |
| backend    | `npm run create-admin`  | Create the first admin user from `.env` |

## Environment variables

**frontend/.env**

| Variable | Example | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | Backend URL. Leave empty for mock mode |
| `VITE_USE_MOCK_API` | `true` / `false` | Force mock data and simulated form submissions |
| `VITE_API_TIMEOUT_MS` | `12000` | API request timeout |
| `VITE_WHATSAPP_NUMBER` | `91XXXXXXXXXX` | Enables WhatsApp buttons (digits only, with country code) |
| `VITE_CONTACT_PHONE` / `_EMAIL` / `_ADDRESS` | — | Public contact details. Placeholders are shown until set |
| `VITE_SITE_URL` | `https://yourdomain.com` | Used for Open Graph URLs |

**backend/.env**

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (default 5000) |
| `MONGODB_URI` | MongoDB connection string **(required)** |
| `JWT_SECRET` | Long random secret for signing tokens **(required)** |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `1d` |
| `CORS_ORIGINS` | Comma-separated list of allowed frontend URLs |
| `FORM_RATE_LIMIT_WINDOW_MINUTES` / `FORM_RATE_LIMIT_MAX` | Spam protection for public forms |
| `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Only used by `npm run create-admin` |

`.env` files are git-ignored. Never commit real secrets or contact details you don't want public.

## Content honesty notes

* **Prices:** packages show *"Request a Custom Quote"*. Set real prices in `frontend/src/data/packages.js` (or in the database) once they're decided.
* **Gallery:** the photos are royalty-free stock images from Pexels and Unsplash, labelled *Sample inspiration*. Replace them with real event photos via `frontend/src/data/images.js`.
* **Testimonials:** the three entries are clearly labelled demos. Replace them with genuine, consented reviews.
* **Brand story:** the About page story is marked *Proposed* until you finalise it.
* No business history, awards, experience claims or customer numbers have been invented.

## Where to edit common things

| I want to change… | Edit |
| --- | --- |
| Phone, email, address, WhatsApp | `frontend/.env` (see table above) |
| Services and their offerings | `frontend/src/data/services.js` |
| Packages and pricing text | `frontend/src/data/packages.js` |
| Any image | `frontend/src/data/images.js` |
| Gallery items and categories | `frontend/src/data/gallery.js` |
| FAQs | `frontend/src/data/faqs.js` |
| About, values, "Why choose us", process copy | `frontend/src/data/content.js` |
| Form dropdown options | `frontend/src/data/formOptions.js` (+ `backend/src/models/constants.js`) |
| Colours and fonts | `frontend/tailwind.config.js`, `frontend/src/styles/index.css`, `frontend/index.html` |
| Navigation links | `frontend/src/data/navigation.js` |

## Documentation

* [`docs/SETUP_GUIDE.md`](docs/SETUP_GUIDE.md): installation, MongoDB, Antigravity IDE workflow, deployment
* [`docs/PROJECT_STRUCTURE.md`](docs/PROJECT_STRUCTURE.md): folder-by-folder architecture
* [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md): every endpoint with request and response examples
* [`docs/FUTURE_ENHANCEMENTS.md`](docs/FUTURE_ENHANCEMENTS.md): roadmap and how the code is prepared for it

## Verification performed

* `npm run build` for the frontend completes with no errors or warnings.
* All 8 routes and the 404 page were rendered in a headless browser at desktop (1440px) and mobile (390px) widths.
* Booking and contact forms were tested end to end: validation errors, Indian mobile format, prefill from "Enquire Now" links, mock submission and reference ID.
* Theme toggle with persistence, gallery filters, lightbox keyboard controls and the mobile menu were tested.
* Backend routes, validation, honeypot, NoSQL-injection sanitising, JWT auth and role checks were tested over HTTP with in-memory data stores. Seed data validates against every Mongoose schema.
