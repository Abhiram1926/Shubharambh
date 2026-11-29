# Setup Guide

## 1. Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 18.17+ (20 or 22 LTS recommended) | Includes npm. Check with `node -v` |
| MongoDB | 6+ local, **or** a free MongoDB Atlas cluster | Only needed for the backend |
| Git | any | Optional, recommended |

## 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173.

**Mock mode (default).** `VITE_USE_MOCK_API=true` means:
* Services, packages, gallery and testimonials load from `src/data/*` after a short simulated delay, so loading states are visible.
* Form submissions are simulated and return a reference like `SBE-20270214-AB12`. They are stored in your browser's localStorage under `shubharambh-mock-enquiries` / `shubharambh-mock-contact`, for developer inspection only.

**Production build:**

```bash
npm run build      # outputs frontend/dist
npm run preview    # serves dist on http://localhost:4173
```

## 3. Backend

### 3.1 Get a MongoDB connection string

* **Local:** install MongoDB Community Server. The connection string is `mongodb://127.0.0.1:27017/shubharambh_events`.
* **Atlas:** create a free cluster, add a database user, allow your IP, and copy the `mongodb+srv://…` string.

### 3.2 Configure and run

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:

```ini
MONGODB_URI=mongodb://127.0.0.1:27017/shubharambh_events
JWT_SECRET=<paste output of the command below>
CORS_ORIGINS=http://localhost:5173,http://localhost:4173
```

Generate a strong secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Then:

```bash
npm run seed           # loads website content into MongoDB
npm run dev            # starts the API with auto-reload
```

Check http://localhost:5000/api/health. It should report `"database": "connected"`.

### 3.3 Create the first admin

Add these to `backend/.env` temporarily:

```ini
ADMIN_NAME=Your Name
ADMIN_EMAIL=you@yourdomain.com
ADMIN_PASSWORD=<at least 10 characters>
```

```bash
npm run create-admin
```

Then **delete `ADMIN_PASSWORD` from `.env`**. Sign in with `POST /api/auth/login` to get a token for the protected enquiry endpoints (see `API_DOCUMENTATION.md`).

## 4. Connect the frontend to the backend

In `frontend/.env`:

```ini
VITE_API_BASE_URL=http://localhost:5000/api
VITE_USE_MOCK_API=false
```

Restart `npm run dev`, since Vite reads `.env` only at startup. Submitting the Book an Event form now stores a real enquiry in MongoDB.

If the backend is unreachable in live mode:
* Catalogue sections (services, packages, gallery, testimonials) fall back to local data, so the site still looks complete.
* Forms show a clear error message instead of pretending to succeed.

## 5. Working in Antigravity IDE

Antigravity is a VS Code–based, agent-assisted IDE, so the usual VS Code workflow applies.

1. **Unzip** `SHUBHARAMBH-Events.zip` somewhere convenient, e.g. `Documents/Projects/`.
2. In Antigravity choose **File → Open Folder…** and select the `shubharambh-events` folder (the root, not `frontend` or `backend`). Both apps and the docs are then visible in one workspace.
3. Open the integrated terminal (**Terminal → New Terminal**). Use the **split** button to get two terminals:
   * Terminal 1: `cd frontend && npm install && npm run dev`
   * Terminal 2: `cd backend && npm install && npm run dev`, once `.env` is configured
4. Recommended extensions (available from the Open VSX marketplace): *Tailwind CSS IntelliSense*, *ES7+ React snippets*, *Prettier*, *MongoDB for VS Code*.
5. **Path alias:** frontend imports use `@/` for `frontend/src/`, for example `import Button from '@/components/common/Button'`. This is configured in `vite.config.js`.
6. **Working with the Antigravity agent:** give it focused instructions that point at the right file. For example: *"In `frontend/src/data/packages.js`, set the Premium package label to 'Starting from ₹X'"* or *"Add a new FAQ to `frontend/src/data/faqs.js`"*. Because content lives in data files, most changes need no component edits.
7. After agent-made changes, run `npm run build` in `frontend/` to confirm everything still compiles.

## 6. Deployment overview

| Part | Suggested hosts | Notes |
| --- | --- | --- |
| Frontend (`frontend/dist`) | Netlify, Vercel, Cloudflare Pages, Render Static Site | Configure an SPA fallback so all paths serve `index.html` |
| Backend | Render, Railway, a VPS (PM2 + Nginx) | Set every `.env` variable in the host's dashboard. `NODE_ENV=production` |
| Database | MongoDB Atlas | Restrict network access to your backend host |

SPA fallback examples:
* **Netlify:** add `frontend/public/_redirects` containing `/*  /index.html  200`
* **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`

Remember to add your production frontend URL to `CORS_ORIGINS` and set `VITE_API_BASE_URL` to the production API URL before building.

## 7. Troubleshooting

| Problem | Fix |
| --- | --- |
| `Invalid environment configuration` on backend start | `MONGODB_URI` or `JWT_SECRET` is missing in `backend/.env` |
| `MongoServerSelectionError` | MongoDB isn't running, or your IP isn't allowed in Atlas |
| Browser shows a CORS error | Add the exact frontend origin (scheme + host + port) to `CORS_ORIGINS` |
| `.env` changes not applied | Restart the dev server |
| Images not showing | Placeholder photos load from Pexels/Unsplash and need internet. An on-brand maroon fallback shows if one fails |
| WhatsApp buttons missing or disabled | Set `VITE_WHATSAPP_NUMBER` (digits with country code) |
