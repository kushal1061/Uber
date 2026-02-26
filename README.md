# Uber Clone (MERN + Socket.IO)

A full-stack Uber-style ride booking app with separate user and captain flows, real-time ride updates, and Google Maps-powered location services.

## Features

- User and captain authentication (JWT)
- Ride creation, fare estimation, and lifecycle management
- Real-time events with Socket.IO (`new-ride`, `ride-confirmed`, `ride-started`, `ride-ended`)
- Google Maps integration (geocoding, distance/duration, place suggestions)
- Protected routes for user and captain dashboards

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, GSAP, Socket.IO Client, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), Socket.IO, JWT, bcrypt
- APIs: Google Maps Geocoding, Distance Matrix, Places Autocomplete

## Project Structure

```text
Uber/
|-- backend/
|   |-- controllers/
|   |-- db/
|   |-- middlewares/
|   |-- models/
|   |-- routes/
|   |-- services/
|   |-- app.js
|   |-- server.js
|   `-- socket.js
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   `-- pages/
|   `-- vite.config.js
`-- README.md
```

## Prerequisites

- Node.js 18+
- npm
- MongoDB connection string (local or Atlas)
- Google Maps API key with required APIs enabled

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_MAPS_API=your_google_maps_api_key
```

### Frontend (`frontend/.env`)

```env
VITE_BASE_URL=http://localhost:3000
VITE_API_URL=http://localhost:3000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Installation

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Run Locally

1. Start backend:

```bash
cd backend
node server.js
```

2. Start frontend (new terminal):

```bash
cd frontend
npm run dev
```

3. Open the app:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

## Backend API Overview

Base URL: `http://localhost:3000`

- User routes (`/users`)
- `POST /register`
- `POST /login`
- `GET /profile` (auth required)
- `GET /logout` (auth required)

- Captain routes (`/captains`)
- `POST /register`
- `POST /login`
- `GET /profile` (auth required)
- `GET /logout` (auth required)

- Maps routes (`/maps`, user auth required)
- `GET /get-coordinates?address=...`
- `GET /get-distance-time?origin=...&destination=...`
- `GET /get-suggestions?input=...`

- Ride routes
- `POST /rides/create` (user auth)
- `GET /rides/get-fare?pickup=...&destination=...` (user auth)
- `POST /rides/confirm` (captain auth)
- `GET /rides/start-ride?rideId=...&otp=...` (captain auth)
- `POST /rides/end-ride` (captain auth)

## Real-Time Socket Events

- Client emits:
- `join` with `{ userId, userType }`
- `update-location-captain` with location coordinates

- Server emits:
- `new-ride`
- `ride-confirmed`
- `ride-started`
- `ride-ended`

## Notes

- Auth token is expected in `Authorization: Bearer <token>` for protected endpoints.
- Captains are matched in a radius around pickup coordinates.
- Fare is calculated from distance and duration returned by Google Distance Matrix.
