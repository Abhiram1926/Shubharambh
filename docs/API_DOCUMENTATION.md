# API Documentation

Base URL (local): `http://localhost:5000/api`

All responses are JSON in a consistent envelope:

```json
{ "success": true, "message": "optional", "data": {}, "meta": {} }
{ "success": false, "message": "Please correct the highlighted fields.", "errors": { "mobile": "..." } }
```

| Status | Meaning |
| --- | --- |
| 200 / 201 | OK / created |
| 400 | Validation failed (see `errors`) or malformed JSON |
| 401 | Missing, invalid or expired token |
| 403 | Signed in but role not allowed |
| 404 | Not found |
| 409 | Duplicate record |
| 413 | Body larger than 20 KB |
| 429 | Rate limit exceeded |
| 500 | Server error (details hidden in production) |

**Authentication:** protected routes need `Authorization: Bearer <token>`, obtained from `POST /api/auth/login`.

**Roles:** `admin`, `staff`, `customer`. The customer role exists for future customer accounts and has no admin access.

---

## Endpoint summary

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | Public | API and database status |
| POST | `/enquiries` | Public (rate-limited) | Submit a booking request |
| GET | `/enquiries` | admin, staff | List enquiries (paginated) |
| GET | `/enquiries/:id` | admin, staff | Enquiry details |
| PUT | `/enquiries/:id` | admin, staff | Update status / internal notes |
| DELETE | `/enquiries/:id` | admin | Delete an enquiry |
| POST | `/contact` | Public (rate-limited) | Send a contact message |
| GET | `/contact` | admin, staff | List contact messages |
| GET | `/services` | Public | Active service categories |
| GET | `/packages` | Public | Active packages |
| GET | `/gallery?category=` | Public | Gallery items, optionally filtered |
| GET | `/testimonials` | Public | Published testimonials |
| POST | `/auth/login` | Public (rate-limited) | Sign in, returns a JWT |
| GET | `/auth/me` | Signed in | Current user |
| GET | `/users` | admin | List users |

---

## Enquiries

### POST /api/enquiries

Creates a **booking request**. This is not a confirmed booking, and no payment is involved.

```json
{
  "customerName": "Ravi Kumar",
  "mobile": "+91 98765 43210",
  "email": "ravi@example.com",
  "eventCategory": "Weddings & Celebrations",
  "eventDate": "2027-02-14",
  "venue": "Hyderabad",
  "guestCount": 250,
  "services": ["catering", "decoration"],
  "budgetRange": "Not sure yet",
  "packageId": "premium",
  "notes": "Telugu traditions; vegetarian menu."
}
```

| Field | Rules |
| --- | --- |
| `customerName` | required, 2–80 chars |
| `mobile` | required, Indian mobile (10 digits starting 6–9; `+91`/`0` prefix accepted, stored as 10 digits) |
| `email` | required, valid email (stored lowercase) |
| `eventCategory` | required, one of: `Traditional & Family Milestones`, `Pooja & Spiritual Services`, `Weddings & Celebrations`, `College & Cultural Events`, `Corporate Events`, `Other` |
| `eventDate` | required, today or later |
| `venue` | required, ≤150 chars |
| `guestCount` | required, integer 1–100000 |
| `services` | required, non-empty array of: `decoration`, `catering`, `pandit`, `staffing`, `venue`, `photography`, `entertainment`, `full-planning` |
| `budgetRange` | optional, one of the ranges in `backend/src/models/constants.js` |
| `packageId` | optional, e.g. `essential`, `classic`, `premium`, `royal` |
| `notes` | optional, ≤1500 chars |

Unknown fields are dropped. A filled `website` field (honeypot) is silently discarded.

**201 response**

```json
{
  "success": true,
  "message": "Thank you! Your enquiry has been received. Our team will contact you shortly.",
  "data": { "referenceId": "SBE-20261129-90FBE7", "status": "new", "createdAt": "2026-11-29T12:54:21.632Z" }
}
```

### GET /api/enquiries  *(admin, staff)*

Query parameters: `status` (`new`, `contacted`, `proposal_sent`, `confirmed`, `completed`, `cancelled`), `page` (default 1), `limit` (1–100, default 20), `search` (name, email, mobile, reference or venue).

```json
{ "success": true, "data": [ { "...enquiry" } ], "meta": { "page": 1, "limit": 20, "total": 42, "totalPages": 3 } }
```

### GET /api/enquiries/:id  *(admin, staff)*

Returns one enquiry. An invalid ObjectId returns 400, and an unknown id returns 404.

### PUT /api/enquiries/:id  *(admin, staff)*

Only workflow fields can be changed. Customer-submitted data is never overwritten.

```json
{ "status": "contacted", "internalNotes": "Called on 12 Jan; sending proposal Friday." }
```

### DELETE /api/enquiries/:id  *(admin only)*

```json
{ "success": true, "message": "Enquiry deleted." }
```

---

## Contact

### POST /api/contact

```json
{
  "fullName": "Anita Sharma",
  "phone": "9123456789",
  "email": "anita@example.com",
  "eventType": "Housewarming",
  "eventDate": "2027-03-10",
  "guestCount": 80,
  "eventLocation": "Pune",
  "budget": "₹50,000 – ₹1,00,000",
  "message": "Need pandit and catering."
}
```

`fullName`, `phone`, `email` and `eventType` are required; the rest are optional. The response is 201 with `data.referenceId` (prefix `SBC-`).

---

## Catalogue (public)

### GET /api/services

```json
{ "success": true, "data": [ { "id": "weddings", "slug": "weddings", "title": "Weddings & Celebrations",
  "overviewTitle": "Weddings & Celebrations", "icon": "Heart", "image": "https://…", "summary": "…",
  "description": "…", "offerings": ["…"], "order": 2 } ] }
```

### GET /api/packages

```json
{ "success": true, "data": [ { "id": "premium", "key": "premium", "name": "Premium Celebration",
  "tagline": "Our most requested", "description": "…", "idealFor": ["Weddings"], "included": ["…"],
  "pricing": { "amount": null, "currency": "INR", "label": "Request a Custom Quote" }, "featured": true } ] }
```

### GET /api/gallery?category=weddings

`category` is optional: `traditional`, `weddings`, `corporate`, `cultural`, `decorations`, `catering`. Items with `isSample: true` are stock inspiration and are labelled that way by the frontend.

### GET /api/testimonials

Returns only `isPublished: true` entries. Seeded demo entries have `isDemo: true` and are labelled as demos on the site.

---

## Auth

### POST /api/auth/login

```json
{ "email": "admin@yourdomain.com", "password": "••••••••••" }
```

```json
{ "success": true, "message": "Signed in.", "data": { "token": "eyJhbGci…", "user": { "_id": "…", "name": "…", "email": "…", "role": "admin" } } }
```

Wrong email and wrong password return the same 401 message, so the endpoint doesn't reveal which accounts exist. It allows 10 attempts per 15 minutes per IP.

Public self-registration is intentionally **not** exposed yet. Admin and staff accounts are created with `npm run create-admin`. See `FUTURE_ENHANCEMENTS.md` for customer accounts.

### GET /api/auth/me

Returns the signed-in user.

---

## Example: curl

```bash
# Submit an enquiry
curl -X POST http://localhost:5000/api/enquiries \
  -H "Content-Type: application/json" \
  -d '{"customerName":"Ravi Kumar","mobile":"9876543210","email":"ravi@example.com","eventCategory":"Corporate Events","eventDate":"2027-05-01","venue":"Bengaluru","guestCount":120,"services":["catering"]}'

# Sign in and list enquiries
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"you@yourdomain.com","password":"your-password"}' | node -pe "JSON.parse(require('fs').readFileSync(0)).data.token")
curl http://localhost:5000/api/enquiries -H "Authorization: Bearer $TOKEN"
```

## Security measures

* `helmet` security headers; `x-powered-by` disabled
* CORS restricted to `CORS_ORIGINS`
* JSON body limit 20 KB
* Rate limits: whole API (500 per 15 min), public forms (configurable, default 20 per 15 min), login (10 per 15 min)
* MongoDB operator-injection sanitising (`$` / `.` keys stripped)
* Whitelist validation: unknown fields are dropped
* Passwords hashed with bcrypt (cost 12) and never returned in responses
* Honeypot field on public forms
* Stack traces hidden in production
