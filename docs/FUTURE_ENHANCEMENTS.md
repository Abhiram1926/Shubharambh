# Future Enhancements

The first release deliberately focuses on the customer-facing website and enquiry management. The items below are **not implemented**. This document records how the current code is prepared for each one, so they can be added cleanly later.

## Roadmap (suggested order)

| Phase | Feature | Builds on |
| --- | --- | --- |
| 1 | **Admin dashboard** (enquiry inbox, status updates, contact messages) | Existing protected `GET/PUT/DELETE /api/enquiries` and `GET /api/contact` |
| 1 | **Email notifications** (to the team on new enquiry, acknowledgement to customer) | Hook into `enquiryService.create` / `contactService.create` |
| 1 | **Dynamic service and package management** | `Service` and `Package` models already exist and the frontend already reads from the API |
| 2 | **WhatsApp Business API** notifications | Same hook points as email; the frontend already builds WhatsApp links from config |
| 2 | **Customer login and registration** | `User` model has a `customer` role; add `POST /auth/register` + verification |
| 2 | **Booking status tracking** for customers | `Enquiry.status` workflow and `referenceId` already exist; add a "track my enquiry" lookup |
| 3 | **Online booking management** (confirmed bookings separate from enquiries) | New `Booking` model referencing `Enquiry` |
| 3 | **Payment gateway** (e.g. Razorpay) for advances | New `Payment` model + webhook route; never store card data |
| 3 | **Invoice generation** (PDF, GST-ready) | Generated from `Booking` + `Payment` |
| 3 | **Vendor management** (decorators, caterers, pandits) | New `Vendor` model; link to bookings |
| 3 | **Event staff management and scheduling** | `User` role `staff`; `Enquiry.assignedTo` already exists |
| 4 | **Customer reviews** with moderation | `Testimonial` model already has `consentReceived` and `isPublished` |
| 4 | **SEO and blog management** | New `Post` model; consider pre-rendering (see below) |

## Implementation notes

### Admin dashboard
* Build it as a **separate route tree** (e.g. `/admin/*`) or a separate Vite app, so customer bundle size is unaffected.
* Store the JWT in memory plus a refresh-token flow, or move to httpOnly cookies. Add `POST /auth/refresh` and `POST /auth/logout`.
* Add admin CRUD endpoints for `Service`, `Package`, `GalleryItem` and `Testimonial` behind `protect, authorize('admin')`.
* Gallery uploads: use object storage (S3, Cloudinary or similar) with signed uploads. Don't store images in MongoDB.

### Notifications
* Create `backend/src/services/notificationService.js` with `notifyNewEnquiry(enquiry)`.
* Use a transactional email provider (e.g. Resend, SES, SendGrid) configured through `.env`.
* For reliability at scale, push notifications onto a queue (e.g. BullMQ + Redis) instead of sending inline.

### Customer accounts
* Add email or OTP verification before activating accounts. Indian users often prefer mobile OTP.
* Link enquiries to `User` via an optional `customer` field so existing enquiries keep working.

### Payments
* Use the provider's hosted checkout and **verify webhook signatures** server-side.
* Record payments in their own collection and treat the provider as the source of truth.
* Show clear cancellation and refund terms before payment, once your policies are final.

### SEO
* The site is a client-rendered SPA with per-page meta tags. For stronger SEO, consider pre-rendering static pages (e.g. `vite-plugin-prerender`) or migrating pages to a framework with SSR.
* Add `sitemap.xml` and structured data (`LocalBusiness` / `EventPlanner` schema) once the business address is final.

### Testing and quality
* Frontend: add Vitest + React Testing Library for forms and hooks, and Playwright for key journeys.
* Backend: add Vitest/Jest + Supertest against `createApp()` with `mongodb-memory-server`.
* Add ESLint + Prettier configs and a CI workflow (lint → test → build).

## Before launch checklist

- [ ] Real phone, email, address and WhatsApp number in `frontend/.env`
- [ ] Real social media links in `frontend/src/data/siteConfig.js`
- [ ] Replace stock photos with real event photography (`frontend/src/data/images.js`)
- [ ] Remove or replace demo testimonials with genuine, consented reviews
- [ ] Finalise the brand story and remove the "Proposed" label (`AboutPage.jsx`)
- [ ] Confirm the FAQ answers match your actual policies
- [ ] Decide on pricing display (keep "Request a Custom Quote" or add "Starting from")
- [ ] Add a Privacy Policy page describing how enquiry data is used and stored
- [ ] Production `.env` values: strong `JWT_SECRET`, Atlas URI, correct `CORS_ORIGINS`
- [ ] Custom domain + HTTPS, SPA fallback configured on the host
