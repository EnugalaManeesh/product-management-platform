# Slooze Front-End Challenge - Polished Hybrid UI

This project is the updated, polished UI build for the Slooze front-end take-home:
- Hybrid navigation: Top bar + collapsible Sidebar
- Clean minimal SaaS base + modern dashboard widgets + glassmorphism accents
- Authentication (mocked via json-server)
- Role-based access (Manager, Store Keeper)
- Manager-only Dashboard
- Products list with Add/Edit (CRUD using json-server)
- Light/Dark theme persisted to localStorage
- Search, responsive layout, improved modal design

## Run locally

1. Install dependencies:
   ```
   npm install
   ```

2. Start mock API (separate terminal):
   ```
   npm run mock-api
   ```
   The mock API will run at http://localhost:4000

3. Start the front-end:
   ```
   npm run dev
   ```

## Demo accounts
- manager@slooze.xyz / pass123  (Manager)
- store@slooze.xyz   / pass123  (Store Keeper)

## Notes
- For a live demo, deploy the frontend to Vercel and consider using mockapi.io or a lightweight server for the API.
- This project is front-end focused. Real auth should use server-side tokens/cookies.
