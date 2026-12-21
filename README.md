# Evofy — Event Management System

Evofy is an event management system built with React. It provides a structured dashboard interface for creating and managing events, browsing event listings, and handling users/attendees and activity-related information through forms and tables.

[![Evofy dashboard](EVOFY/docs/screenshot.jpg)](https://evofy-winol.vercel.app)

**▶ Live demo:** [https://evofy-winol.vercel.app](https://evofy-winol.vercel.app)

## Demo Login

The app opens signed in as the demo user. If you log out, use these credentials on the login page:

- **Email:** `demo@evofy.app`
- **Password:** `evofy123`

(Or tap **Use demo credentials** / **Login as demo user** on the login page.)

## Features

- **Demo login / logout** — session persisted in localStorage; login page shows the demo credentials with one-tap autofill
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
