# TripNinjha Ai - Frontend Only

This is a standalone frontend version of the Uber clone application with all backend logic removed and replaced with mock data.

## Features

- User authentication (mock)
- Captain authentication (mock)
- Ride booking flow
- Live tracking (mock)
- Vehicle selection
- Ride confirmation
- Driver/captain interface

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

### User Flow

1. Start at the landing page
2. Login or signup as a user
3. Enter pickup and destination locations
4. Select vehicle type
5. Confirm ride
6. Wait for driver (simulated)
7. Track ride progress

### Captain Flow

1. Login or signup as a captain
2. Wait for ride requests (simulated after 5 seconds)
3. Accept ride requests
4. Start ride with OTP
5. Complete ride

## Mock Data

All backend API calls have been replaced with mock data:

- User authentication uses mock tokens
- Ride requests are simulated with timeouts
- Location tracking uses browser geolocation
- Fare calculations are hardcoded

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- GSAP for animations
- React Router
- Google Maps API (for maps display)

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/       # React context providers
├── pages/         # Page components
├── assets/        # Static assets
├── App.jsx        # Main app component
└── main.jsx       # Entry point
```

## Notes

- This is a demonstration version with no real backend integration
- All data is simulated and resets on page refresh
- Google Maps API key is required for map functionality
- Socket.io functionality has been removed
