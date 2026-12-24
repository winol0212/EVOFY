# Evofy — Event Management System

Evofy is an event management system built with React. It provides a structured dashboard interface for creating and managing events, browsing event listings, and handling users/attendees and activity-related information through forms and tables.

[![Evofy dashboard](EVOFY/docs/screenshot.jpg)](https://evofy-winol.vercel.app)

**▶ Live demo:** [https://evofy-winol.vercel.app](https://evofy-winol.vercel.app)

## Demo Login

The app opens signed in as the demo user. If you log out, the login page shows both demo accounts with autofill and one-tap login buttons:

- 👤 **User account** — Email: `demo@evofy.app` · Password: `evofy123`
- 🛡️ **Admin account** — Email: `admin@evofy.app` · Password: `admin123` (opens the Admin Dashboard)

## Features

- **Demo login / logout with roles** — user (`demo@evofy.app`) and admin (`admin@evofy.app`) demo accounts, session persisted in localStorage, login page shows both accounts with one-tap autofill/login
- **Admin dashboard** (`#/admin`, admin only) — 8 KPI cards, registrations by category/month charts, recent activity feed, all-events management (search/filter, View, Feature/Unfeature for the Home carousel, Delete), users management for **42 users** (enable/disable), communities management, events/users CSV export and **Reset demo data** (restores the rich seeded defaults)
- **User profile page** (`#/profile`) — avatar, role badge, stats, edit profile (name reflected in header and QR ticket), My Tickets with QR pass, Liked Events, My Created Events, Communities Joined, account settings (dark mode, change/reset password, log out)
- **Professional home page** — gradient hero with event search, category chips and live stats, featured carousel, Trending Now rail and Upcoming Events, with hover-lift cards, date badges, countdown timers, seats-left capacity bars and Free/₹ price badges
- Home, Popular, Explore (search + category/date/price filters + sorting), All, Tech Events and Best of Events feeds with **32 seeded Mangaluru events** (Nov 2026–Mar 2027, upcoming + past, 6 categories, featured/trending, capacity/price/agenda on every event) plus 3 demo events created by the demo user
- **Event details page** — banner, agenda, venue, capacity, discussion/comments, Share and Add to Calendar (.ics)
- **QR ticket pass** — register for an event and get a scannable QR ticket; the demo user starts with **10 registrations/tickets, 10 liked events and 3 created events**, so My Events and the profile stats are full from the first visit
- **Organiser analytics** — 8 KPI cards, registrations by category/month, top events, a 200+ row attendees table (registered/checked-in/waitlisted) and CSV exports; every event page has 6–8 discussion comments
- **Calendar view** — month grid of events with prev/next navigation (13 events in January 2027 alone)
- Create, **edit, duplicate and delete** your own events with form validation and image preview (saved in localStorage)
- Join/Register and Like buttons on every event card, with live attendee counts and toast notifications
- Communities page with **12 joinable communities** (14,700+ members); the demo user starts joined to 5 of them
- **Dark mode** toggle (persisted), responsive dashboard layout with sidebar navigation
- Evofy Rules, Privacy Policy and User Agreement pages

Existing browsers are upgraded automatically: a one-time seed-version migration merges the new demo registrations, likes, communities and created events into localStorage **without wiping** anything the user created, their profile, or their password.

## Tech Stack

- React
- Material UI
- Bootstrap
- React Router
- React Icons
- qrcode.react (QR ticket passes)
- ApexCharts
- Styled Components

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm start` — runs the app in development mode
- `npm test` — launches the test runner
- `npm run build` — builds the app for production into the `build` folder

## Author

Winol Fernandes

- Portfolio: https://winol0212.github.io/
- GitHub: https://github.com/winol0212
- LinkedIn: https://www.linkedin.com/in/winol-fernandes-803591349
