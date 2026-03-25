# User Directory

A responsive web application built with **React**, **TypeScript**, and **Tailwind CSS** that displays a list of users fetched from a REST API. Users can search, sort, and view detailed information about each user.

## Features

- Browse a list of users with name, email, phone, and company info
- Search users by name or email in real time
- Sort by name or company (ascending/descending)
- Click any user to view their full profile (contact, company, address)
- Fully responsive design for mobile and desktop

## Tech Stack

- React 18
- TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)

## API

User data is fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users).

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
npm install
Run Development Server

npm run dev
The app will be available at http://localhost:8080.

Build for Production

npm run build
Project Structure
src/
├── components/ui/    # Reusable UI components (Button, Card, Input, etc.)
├── hooks/
│   └── useUsers.ts   # Custom hook to fetch user data from API
├── pages/
│   ├── Index.tsx      # Main page — user list with search & sort
│   ├── UserDetail.tsx # Individual user profile page
│   └── NotFound.tsx   # 404 page
├── App.tsx            # Root component with route definitions
└── main.tsx           # Entry point
How It Works
useUsers hook fetches all users from the API on page load
The Index page renders a searchable, sortable table of users
Clicking a user navigates to /user/:id which fetches that user's details
useUser hook fetches a single user by ID for the detail page