# Wanderlust (Airbnb clone)

Listings with photos, maps and reviews. Built with Express 5, MongoDB (Mongoose), EJS, Passport, Cloudinary and Mapbox.

## Setup

Needs Node.js 20.19 or newer.

1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm run dev`, then open http://localhost:8000

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app and restarts it when you save a file |
| `npm start` | Starts the app once, for production |
| `npm run seed <username>` | Adds the 34 sample listings, owned by a user who has already signed up |
| `npm run seed <username> reset` | Same, but **deletes every listing and review first** |

## Where things are

| Path | What's in it |
| --- | --- |
| `app.js` | Puts the app together and starts it |
| `config/` | Environment variables, sessions, Passport |
| `routes/` | Which URL runs which middleware and controller |
| `middleware/` | Login and ownership checks, form validation, image upload rules, loading a listing, error pages |
| `controllers/` | What each page or form does |
| `services/` | Code that talks to Cloudinary and Mapbox |
| `models/` | Mongoose schemas |
| `utils/` | `ExpressError`, for errors whose message may be shown to the user |
| `views/`, `public/` | EJS templates, CSS and browser JavaScript |
| `init/` | Sample data and the seed script |
