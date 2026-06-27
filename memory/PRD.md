# Top of The Town — Neemrana Website (PRD)

## Original Problem
Modern high-converting marketing website for "Top of The Town - Neemrana" — Brewery, Restaurant & Skybar on the 8th floor of Regent Square Mall, Neemrana, Rajasthan. Goal: convert visitors into customers.

## User Choices
- Theme: light beige + white/black aesthetic fonts + pastel colors
- Sections: Hero, About, Menu, Services, Testimonials, Gallery, Reservation CTA, Contact with Google Maps, Footer w/ socials
- Reservation: validate, success message, reset form, easily wired to backend
- Integrations: Phone +91 9116003099, Instagram link, Swiggy & Zomato order links

## Architecture
- Frontend: React + Tailwind, Cormorant Garamond + Outfit fonts, custom pastel palette, framer-less reveal via IntersectionObserver
- Backend: FastAPI + Mongo. Endpoints: GET /api/, POST /api/reservations, GET /api/reservations, POST /api/contact
- No 3rd-party integrations (just outbound links to Swiggy/Zomato/Instagram)

## Implemented (Dec 2025 — v1)
- Navbar (sticky glass) with mobile drawer
- Hero (asymmetric layout, image stack, rating badges, scrolling marquee)
- About (story + stats + image stack)
- Services (6 pastel cards)
- Menu (6 categories with tabs, dotted-leader prices, signature badges)
- Gallery (bento grid)
- Testimonials (3 real Google reviews)
- Reservation form with validation + success state + DB persistence
- Contact (info cards + embedded Google Maps)
- Footer (dark contrast)

## Backlog (P1)
- Real Swiggy/Zomato direct restaurant URLs (currently homepage)
- Admin dashboard to view reservations
- Email confirmation via Resend
- Calendar component with disabled past dates (Shadcn calendar in popover)

## Test Credentials
None — public site only.
