# AI Rules — Mahjong Frontend

## Tech Stack

- **Next.js 15** with App Router (`src/app/`) — all pages, layouts, and API routes live here.
- **React 19** — functional components with hooks; no class components.
- **TypeScript 5** — strict mode enabled; write typed code everywhere.
- **Tailwind CSS v4** — utility-first styling; no custom CSS files except `globals.css`.
- **shadcn/ui** — prebuilt, accessible UI primitives in `src/components/ui/`.

## Library Usage Rules

### UI Components
- **shadcn/ui components** (`src/components/ui/`) are the default for buttons, inputs, dialogs, tables, forms, etc.
- **Radix UI** primitives are already wrapped by shadcn/ui — do not import Radix directly unless building a new shadcn component.
- **Lucide React** (`lucide-react`) for all icons. Never use emoji or SVG sprites for icons.
- **Framer Motion** (`framer-motion`) for animations, page transitions, and micro-interactions.

### Styling
- **Tailwind CSS v4** for all styling. Use utility classes exclusively.
- `class-variance-authority` + `tailwind-merge` + `clsx` for component variant management.
- `tw-animate-css` for Tailwind animation utilities.
- Never write raw CSS or inline styles except for dynamic values that cannot be expressed with Tailwind utilities.

### Forms & Validation
- **React Hook Form** (`react-hook-form`) for all form state management.
- **Zod** (`zod`) for schema validation; pair with `@hookform/resolvers`.
- Use the shadcn/ui `<Form />` wrapper components in `src/components/ui/form.tsx`.

### Data Fetching & State
- **TanStack Query** (`@tanstack/react-query`) for server state, caching, and async data fetching.
- Use React `useState` / `useReducer` for purely client-side UI state only.

### Dates & Time
- **date-fns** (`date-fns`) for date manipulation and formatting.
- **dayjs** (`dayjs`) only when a lighter, moment-like API is needed.
- **react-day-picker** (`react-day-picker`) for calendar/date-picker UI (used by shadcn/ui Calendar).

### Charts
- **Recharts** (`recharts`) for all data visualization.

### Notifications
- **Sonner** (`sonner`) for toast notifications (use `src/components/ui/sonner.tsx`).

### Themes
- **next-themes** (`next-themes`) for dark/light mode toggling.

### Carousels
- **Embla Carousel** (`embla-carousel-react`) for carousels and sliders (used by shadcn/ui Carousel).

## Project Conventions

- **Path alias**: Use `@/` to import from `src/` (e.g., `@/components/ui/button`).
- **Components**: Shared components go in `src/components/`. Reusable UI primitives go in `src/components/ui/`.
- **Hooks**: Custom hooks go in `src/hooks/`.
- **Lib/Utils**: Helper functions and utilities go in `src/lib/`.
- **Data**: Static JSON/data files go in `src/data/`.
- **Context**: React contexts go in `src/contexts/`.
- **No `any`**: Avoid `any`; use proper types or `unknown`.
- **Server Components by default**: Use `"use client"` only when hooks, browser APIs, or event handlers are required.
