# College Discovery Platform

A modern college discovery and comparison platform built using Next.js, React, and Tailwind CSS. The platform allows users to explore colleges, compare multiple colleges side-by-side, save preferred colleges, and navigate through dynamic college pages using a responsive and interactive interface.

---

## Features

* Dynamic college detail pages using Next.js App Router
* College comparison system
* Search and filtering functionality
* Save/Bookmark colleges using localStorage persistence
* Global dark/light theme management using React Context API
* REST-style API routes for structured data handling
* Responsive UI for desktop and mobile devices
* Loading states and error handling workflows
* Reusable component-based frontend architecture

---

## Tech Stack

### Frontend

* Next.js
* React
* Tailwind CSS
* TypeScript

### State Management

* React Context API
* useState / useEffect Hooks

### Backend / APIs

* Next.js API Routes

### Deployment

* Vercel
* GitHub

---

## Project Structure

```bash
src
 ├── app
 │    ├── api
 │    ├── college
 │    ├── compare
 │    ├── layout.tsx
 │    └── page.tsx
 │
 ├── components
 │    ├── Navbar.tsx
 │    └── ThemeContext.tsx
 │
 └── data
      └── colleges.ts
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/pulkit027/college-platform.git
```

### Navigate to Project

```bash
cd college-platform
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## Key Concepts Implemented

### Dynamic Routing

Each college has its own dedicated page using:

```bash
/college/[id]
```

### API-Based Data Fetching

Frontend fetches structured data through REST-style API routes.

### Global Theme Management

Implemented centralized theme management using React Context API.

### State Persistence

Saved colleges and theme preferences persist using browser localStorage.

### Responsive Design

Built responsive layouts using Tailwind CSS utility classes.

---

## Future Improvements

* Database integration using Supabase or MongoDB
* User authentication system
* Reviews and ratings system
* Admin dashboard for managing colleges
* Pagination and advanced filtering
* Real college dataset integration
* Search optimization and SEO improvements

---

## Deployment

The project is deployed using Vercel.

---

## Author

Pulkit Maheshwari

* GitHub: [https://github.com/pulkit027](https://github.com/pulkit027)
* LinkedIn: [https://www.linkedin.com/in/pulkit-maheshwari-3a2727303/](https://www.linkedin.com/in/pulkit-maheshwari-3a2727303/)
