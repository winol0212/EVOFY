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
- **Admin dashboard** (`#/admin`, admin only) — KPI cards, registrations-by-category chart, recent activity, all-events management (search/filter, View, Feature/Unfeature for the Home carousel, Delete), users management (enable/disable), communities management, events/users CSV export and **Reset demo data**
- **User profile page** (`#/profile`) — avatar, role badge, stats, edit profile (name reflected in header and QR ticket), My Tickets with QR pass, Liked Events, My Created Events, Communities Joined, account settings (dark mode, change/reset password, log out)
- **Professional home page** — gradient hero with event search, category chips and live stats, featured carousel, Trending Now rail and Upcoming Events, with hover-lift cards, date badges, countdown timers, seats-left capacity bars and Free/₹ price badges
- Home, Popular, Explore (search + category/date/price filters + sorting), All, Tech Events and Best of Events feeds with seeded Mangaluru events
- **Event details page** — banner, agenda, venue, capacity, discussion/comments, Share and Add to Calendar (.ics)
- **QR ticket pass** — register for an event and get a scannable QR ticket; **My Events** lists registered, created and liked events
- **Organiser analytics** — KPI cards, registrations by category, top events, attendees table and CSV exports
- **Calendar view** — month grid of events with prev/next navigation
- Create, **edit, duplicate and delete** your own events with form validation and image preview (saved in localStorage)
- Join/Register and Like buttons on every event card, with live attendee counts and toast notifications
- Communities page with joinable community cards
- **Dark mode** toggle (persisted), responsive dashboard layout with sidebar navigation
- Evofy Rules, Privacy Policy and User Agreement pages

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
