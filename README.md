🛒 Product Management Platform
A modern, responsive, and role-based Product Management Platform built using React + Vite, featuring authentication, role-based access, CRUD operations, dashboard analytics, hybrid navigation UI, and light/dark mode.

This project fulfills all requirements of the Slooze take-home assignment with additional UI polishing and enhancements.

🚀 Features
🔐 Authentication & Authorization

Login using email & password

Role-Based Access Control (RBAC)

Manager → Dashboard + Products

Store Keeper → Products only

Unauthorized routes are blocked via router guards

📦 Product Management

View all products

Search by name / SKU

Add new product

Edit existing product

Responsive product grid layout

Clean and modern modal design for forms

📊 Manager Dashboard

Total SKUs

Total stock quantity

Low-stock insights

Responsive dashboard cards

🎨 Polished Hybrid UI

Top navigation bar + collapsible sidebar

SaaS-style minimal UI

Subtle glassmorphism accents

Responsive for all screen sizes

Smooth theme switching with transitions

🌗 Light / Dark Mode

Toggle theme

Automatically saved in localStorage

🏗️ Tech Stack

React (Vite)

React Router

Context API (Auth + Theme)

Axios

JSON Server (Mock Backend)

CSS (custom styles, glass + SaaS blend)

📂 Project Structure
src/
  api/            -> Axios API helper
  components/     -> Topbar, Sidebar, Layout Shell
  contexts/       -> AuthContext, ThemeContext
  pages/          -> Login, Products, Dashboard, NotFound, Unauthorized
  routes/         -> ProtectedRoute (RBAC)
  styles.css      -> Global UI styles
mock-db.json       -> Mock API data
index.html
package.json
README.md

🛠️ How to Run the Project Locally
1️⃣ Install dependencies
npm install

2️⃣ Start the mock backend (JSON Server)
npm run mock-api


Runs on:

http://localhost:4000

3️⃣ Start the React development server
npm run dev


Open the URL shown in the terminal, usually:

http://localhost:5173

🔑 Demo Credentials
Manager Account
Email: manager@slooze.xyz
Password: pass123

Store Keeper Account
Email: store@slooze.xyz
Password: pass123

🧪 Role-Based Access Summary
Feature	Manager	Store Keeper
Login	
Dashboard	
View Products	
Add/Edit Products	
Role-Based UI	
