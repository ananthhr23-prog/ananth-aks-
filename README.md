# FitPassApp (React + Vite + React Router + Bootstrap 5)

## Features
1. **Home Page** – Featured fitness & wellness classes.
2. **Classes Page** – Full class schedule/catalog and class details view.
3. **Booking Page** – Interactive mat/station selector (`M1`–`M10`), date & session time picker.
4. **Login & Registration** – Client-side member authentication with persistent `localStorage` state.
5. **My Bookings** – Personal class booking history per user.
6. **About & Contact Pages** – Studio overview and contact form.

## Run Locally
```bash
npm install
npm run dev
```
Open the local Vite URL (typically `http://localhost:5173`).

## Run with Docker
```bash
docker build -t fitpass-app .
docker run -d -p 8080:80 --name fitpass fitpass-app
```
Open `http://localhost:8080`.
