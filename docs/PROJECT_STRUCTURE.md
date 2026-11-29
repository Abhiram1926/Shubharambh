# Project Structure

```
shubharambh-events/
├── frontend/                     React + Vite website (independent app)
│   ├── index.html                Fonts, default SEO tags, no-flash theme script
│   ├── vite.config.js            "@" → src alias, vendor chunking
│   ├── tailwind.config.js        Brand colours, semantic theme tokens, fonts
│   ├── .env.example
│   ├── public/
│   │   ├── images/               Put real event photos here (see README inside)
│   │   ├── icons/favicon.svg
│   │   └── robots.txt
│   └── src/
│       ├── main.jsx / App.jsx    Entry → ThemeProvider → Router
│       ├── routes/
│       │   ├── routePaths.js     Every URL in one place + bookingLink() helper
│       │   └── AppRoutes.jsx     Lazy-loaded pages inside MainLayout
│       ├── pages/                One file per route (Home, About, Services, Gallery,
│       │                         Packages, Contact, BookEvent, NotFound)
│       ├── components/
│       │   ├── common/           Button, SmartImage, Reveal, SectionHeading, PageHero,
│       │   │                     States (loading/empty/error), AsyncContent,
│       │   │                     FaqAccordion, ThemeToggle, Logo, FloatingActions…
│       │   ├── layout/           Navbar (incl. mobile menu), Footer, MainLayout
│       │   ├── home/             Homepage sections (Hero, AboutPreview, …, FinalCta)
│       │   ├── services/         ServiceCard, ServiceDetail
│       │   ├── packages/         PackageCard
│       │   ├── gallery/          GalleryFilter, GalleryGrid (masonry), Lightbox
│       │   └── forms/            FormField, MultiSelectChips, ContactForm,
│       │                         BookingForm, SubmissionSuccess, useFormSubmission
│       ├── services/             API layer — the only code that talks to the backend
│       │   ├── apiConfig.js      Base URL, mock switch, endpoints (centralised)
│       │   ├── apiClient.js      fetch wrapper: timeout, JSON, normalised ApiError
│       │   ├── catalogService.js services/packages/gallery/testimonials (+ fallback)
│       │   ├── enquiryService.js Book an Event submissions (mock or live)
│       │   ├── contactService.js Contact submissions (mock or live)
│       │   └── mockStore.js      Mock persistence + reference IDs
│       ├── data/                 ALL editable content (mock data + copy)
│       ├── hooks/                useForm, useAsyncData, usePageMeta, useTheme, useScrolledPast
│       ├── context/              ThemeContext (light/dark, persisted in localStorage)
│       ├── utils/                validators, formSchemas, image (srcset), whatsapp, icons, cn
│       ├── styles/index.css      Tailwind layers + theme CSS variables
│       └── assets/               Bundled assets (logos, SVGs)
│
├── backend/                      Express REST API (independent app)
│   ├── .env.example
│   ├── scripts/
│   │   ├── seed.js               Upserts website content
│   │   └── createAdmin.js        Creates first admin from .env
│   └── src/
│       ├── server.js             Env check → DB connect → listen → graceful shutdown
│       ├── app.js                Express app factory (middleware + routes); testable
│       ├── config/               env.js (validated config), db.js, cors.js
│       ├── routes/               index.js mounts /auth /users /enquiries /contact + catalogue
│       ├── controllers/          Thin HTTP handlers (no DB logic)
│       ├── services/             Business logic and DB queries
│       ├── models/               Mongoose schemas + constants.js (shared enums)
│       ├── validators/           Request schemas per resource
│       ├── middleware/           auth (protect/authorize), validate, security, errorHandler
│       ├── utils/                ApiError, asyncHandler, apiResponse, validation, logger
│       └── data/seedData.js      Initial content for `npm run seed`
│
├── docs/                         This documentation
├── .gitignore
└── README.md
```

## Key design decisions

### Frontend

* **Separation of concerns.** Pages compose sections, sections compose reusable components, components never call `fetch`, and all network access lives in `src/services/`. Switching from mock to live data is a `.env` change.
* **Content as data.** Services, packages, gallery, FAQs, copy, images and form options live in `src/data/`. They use the same shape the backend returns, so the database can replace these files without component changes.
* **Theming.** Semantic Tailwind colours (`bg-page`, `bg-surface`, `text-ink`, `text-ink-muted`, `border-line`) map to CSS variables that switch in `.dark`. Brand colours (`maroon-*`, `gold-*`, `ivory`, `beige`, `charcoal`) stay fixed.
* **States everywhere.** `useAsyncData` + `<AsyncContent>` give every data-driven section a loading skeleton, an error state with retry, and an empty state.
* **Images.** `<SmartImage>` lazy-loads, generates responsive `srcset`s for Pexels/Unsplash, fades in, and shows an on-brand fallback on error.
* **Accessibility.** Skip link, labelled form controls with `aria-invalid` and `aria-describedby`, focus management on route change, in the mobile menu, the lightbox and form success, keyboard support, and `prefers-reduced-motion` respected.
* **SEO.** `usePageMeta` sets the title, description and Open Graph tags per page.
* **Performance.** Route-level code splitting, vendor chunks, lazy images.

### Backend

* **Layered.** route → middleware (rate limit, honeypot, validate, auth) → controller → service → model.
* **Validation as whitelists.** Only fields declared in `validators/*` reach the database.
* **Admin endpoints protected** with JWT plus role checks. Staff can view and update enquiries, and only admins can delete.
* **`createApp()` is separate from `server.js`,** so the app can be tested without opening a port or connecting to a database.

## Naming conventions

* React components: `PascalCase.jsx`. Hooks: `useSomething.js`. Utilities and data: `camelCase.js`.
* Backend models: `PascalCase.js`. Other files: `camelCase.js` with a role suffix (`enquiryController.js`, `enquiryService.js`, `enquiryRoutes.js`, `enquiryValidator.js`).
* Shared enums live in `backend/src/models/constants.js` and `frontend/src/data/formOptions.js`. Update both together.
