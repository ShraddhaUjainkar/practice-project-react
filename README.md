# 🏗️ Clean Architecture LinkedIn Clone (React)

A **React 19 + Vite** client-side application that mirrors a LinkedIn-style feed, built around **Uncle Bob's Clean Architecture** — keeping business logic completely independent of React and any external API.

---

## 🎯 Architecture Overview

```
Presentation Layer  ← React pages & components (Vite / CSR)
        │
        ▼
Hooks               ← React Query hooks bridge UI to use cases
        │
        ▼
Domain Layer        ← Use Cases & repository interfaces (pure TS)
        │
        ▼
Data Layer          ← Concrete API calls & repository implementations
```

The dependency rule is strictly enforced: **inner layers never import from outer layers.**

---

## 🗂️ Folder Structure

```
src/
├── main.tsx                        # App entry point (React Query + Router setup)
├── routes/
│   └── AppRouter.tsx               # React Router v6 route definitions
│
├── domain/                         # Inner circle — no framework dependencies
│   ├── entities/
│   │   ├── Post.ts                 # Post & User types
│   │   └── ToDo.ts                 # Todo type
│   ├── repositories/
│   │   ├── PostRepository.ts       # IPostRepository interface
│   │   └── TodoRepository.ts       # TodoRepository interface
│   └── use-cases/
│       ├── fetchPosts.ts           # fetchPostsUseCase
│       └── fetchTodos.ts           # fetchTodosUseCase
│
├── data/                           # Outer circle — infrastructure
│   ├── api/
│   │   └── DummyFeedApi.ts         # Raw fetch calls (Beeceptor API)
│   └── repositories/
│       ├── BeeceptorPostRepository.ts   # Fetches & merges posts + users
│       └── BeeceptorTosoRepository.ts  # Fetches todos
│
├── hooks/                          # React Query hooks (interface adapters)
│   ├── useGetPosts.ts
│   └── useGetTodos.ts
│
└── presentation/                   # UI layer
    ├── layouts/
    │   └── MainLayout.tsx          # Persistent shell with header
    ├── components/
    │   ├── layout/
    │   │   └── Header.tsx
    │   └── ui/
    │       ├── Card.tsx
    │       └── IconButton.tsx
    └── pages/
        ├── HomePage.tsx            # Feed with posts from Beeceptor
        └── ProfilePage.tsx         # Profile page with todos
```

---

## 🛠️ Tech Stack

| Layer         | Technology                       |
| ------------- | -------------------------------- |
| Framework     | React 19 (Client-Side Rendering) |
| Build Tool    | Vite 5                           |
| Language      | TypeScript 5                     |
| Routing       | React Router v6                  |
| Data Fetching | TanStack React Query v5          |
| Styling       | Tailwind CSS 3                   |
| Data Source   | Beeceptor Mock API               |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

```bash
npm run build    # Production build
npm run preview  # Preview the production build locally
```

---

## 📄 Pages

| Route      | Description                                             |
| ---------- | ------------------------------------------------------- |
| `/`        | Home feed — LinkedIn-style posts fetched from Beeceptor |
| `/profile` | Profile page — displays todos with completion state     |
