# 🚀 LearnHub — Next-Gen Learning Dashboard

A futuristic, highly animated student learning dashboard built as a Frontend Intern Challenge. Features a premium dark-mode interface with buttery-smooth animations, live data from Supabase, and a responsive Bento Grid layout.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-purple)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3fcf8e?logo=supabase)

---

## ✨ Features

- **Dark Mode Only** — Deep background tones with glowing gradient accents
- **Bento Grid Layout** — Dynamic, responsive grid with hero, course, and activity tiles
- **Live Data Fetching** — Courses fetched from Supabase using Next.js Server Components
- **Framer Motion Animations** — Staggered page load, spring-physics hover states, animated progress bars
- **Collapsible Sidebar** — Full sidebar on desktop, icons-only on tablet, bottom nav on mobile
- **Skeleton Loaders** — Pulsing skeleton UI during data fetch with Suspense boundaries
- **Error Handling** — Graceful error boundary with retry functionality
- **Zero Layout Shifts** — All animations use `transform` and `opacity` exclusively

---

## 🏗 Architecture: Server/Client Component Split

### Server Components (RSC)
- **`src/app/page.tsx`** — The main page is a Server Component that fetches course data directly from Supabase on the server. No client-side JavaScript is needed for the initial data fetch, resulting in faster page loads and better SEO.
- **`src/lib/supabase/server.ts`** — Server-side Supabase client factory. Environment variables are securely handled server-side.

### Client Components (`'use client'`)
- **All interactive components** — Sidebar, BentoGrid tiles, GlowCard, ProgressBar, and ActivityTile use `'use client'` because they rely on Framer Motion for animations, `useState` for interaction state, and browser events (hover, click).
- **Data flow** — Server Components fetch data and pass it as props to Client Components, maintaining the RSC data-fetching advantage while enabling rich interactivity.

### Suspense Boundaries
- The dashboard content is wrapped in `<Suspense>` with a `<DashboardSkeleton>` fallback, providing a smooth loading experience while Supabase data streams in.

---

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| Next.js (App Router) | Framework & routing |
| TypeScript | Type safety |
| Supabase | PostgreSQL database & BaaS |
| TailwindCSS | Utility-first styling |
| Framer Motion | Animations & interactions |
| Lucide React | Icon library |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A free [Supabase](https://supabase.com) project

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd dashboard-app
npm install
```

### 2. Set Up Environment Variables
```bash
cp .env.example .env.local
```
Fill in your Supabase credentials in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### 3. Set Up the Database
Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor to create the `courses` table and seed data.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Server Component)
│   ├── page.tsx            # Dashboard page (Server Component)
│   ├── loading.tsx         # Skeleton loading state
│   ├── error.tsx           # Error boundary
│   └── globals.css         # Global styles & theme
├── components/
│   ├── dashboard/
│   │   ├── BentoGrid.tsx   # Main grid layout
│   │   ├── HeroTile.tsx    # Welcome greeting tile
│   │   ├── CourseTile.tsx  # Dynamic course cards
│   │   └── ActivityTile.tsx # Activity heatmap
│   ├── sidebar/
│   │   ├── Sidebar.tsx     # Collapsible sidebar
│   │   └── SidebarItem.tsx # Navigation item
│   └── ui/
│       ├── DynamicIcon.tsx  # Dynamic Lucide icon renderer
│       ├── GlowCard.tsx     # Animated card with hover glow
│       ├── ProgressBar.tsx  # Animated progress bar
│       └── SkeletonLoader.tsx # Loading skeletons
├── lib/
│   └── supabase/
│       ├── server.ts       # Server-side Supabase client
│       └── client.ts       # Client-side Supabase client
└── types/
    └── database.ts         # TypeScript interfaces
```

---

## 🎨 Design Decisions

1. **Grain Texture Overlays** — Subtle SVG noise textures on cards add depth and a premium feel without impacting performance.
2. **Spring Physics** — All hover animations use Framer Motion's spring physics (`stiffness: 300, damping: 20`) for a natural, non-linear feel.
3. **GPU-Accelerated Animations** — Only `transform` and `opacity` properties are animated, avoiding layout shifts and ensuring smooth 60fps animations.
4. **Dynamic Icon Rendering** — Icons are rendered from database string names using a mapping to Lucide components, making the system fully data-driven.

---

## ⚡ Challenges Faced

1. **Dynamic Lucide Icons** — Lucide doesn't export a direct string-to-component mapper. Solved by converting kebab-case icon names to PascalCase and indexing the `icons` object.
2. **Server/Client Boundary** — Framer Motion requires client-side JavaScript, but data fetching should be server-side. Solved by fetching in RSC and passing data as props to client components.
3. **Layout Shift Prevention** — Ensuring hover states (scale, glow) don't trigger reflow. Used CSS `transform` exclusively and fixed positioning for glow overlays.

---

## 📄 License

MIT
