# Iron Pulse Fitness - Full Stack Gym Website

## Overview

A premium full-stack gym and fitness website for "Iron Pulse Fitness" with a dark theme, neon red accents, and a modern UI built with React + Vite frontend and Express backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/iron-pulse)
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Routing**: Wouter

## Pages

1. **Home** (/) - Hero section, stats, programs, testimonials, CTA
2. **About** (/about) - Gym story, mission, facilities, trainers, why choose us
3. **Programs** (/programs) - 6 fitness programs with pricing
4. **Trainers** (/trainers) - 6 trainer profiles with specializations
5. **Membership** (/membership) - 3 pricing plans with registration forms
6. **Gallery** (/gallery) - Grid of fitness images with lightbox
7. **Blog** (/blog) - 6 fitness articles
8. **Contact** (/contact) - Contact form, address, map
9. **Admin Login** (/admin/login) - Secure admin login
10. **Admin Dashboard** (/admin) - Stats, manage contacts & memberships

## Admin Credentials

- **Username**: admin
- **Password**: ironpulse2024

(Can be changed via ADMIN_USERNAME and ADMIN_PASSWORD env vars)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── iron-pulse/           # React + Vite frontend
│   │   ├── src/
│   │   │   ├── pages/        # All 8 public pages + admin pages
│   │   │   ├── components/
│   │   │   │   └── layout/   # Navbar, Footer
│   │   │   └── index.css     # Dark theme CSS variables
│   │   └── public/images/    # AI-generated brand images
│   └── api-server/           # Express API server
│       └── src/routes/       # health, contact, membership, admin
├── lib/
│   ├── api-spec/             # OpenAPI spec + Orval codegen config
│   ├── api-client-react/     # Generated React Query hooks
│   ├── api-zod/              # Generated Zod schemas
│   └── db/
│       └── src/schema/       # contacts.ts, memberships.ts
└── scripts/
```

## API Endpoints

- `POST /api/contact` - Submit contact form
- `POST /api/membership` - Register for membership
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Check admin session
- `GET /api/admin/contacts` - Get all contact submissions
- `GET /api/admin/memberships` - Get all membership registrations
- `GET /api/admin/stats` - Dashboard statistics
- `DELETE /api/admin/contacts/:id` - Delete contact
- `DELETE /api/admin/memberships/:id` - Delete membership

## Database Tables

- `contacts` - Contact form submissions
- `memberships` - Membership registrations

## Design

- Dark theme: #0a0a0a, #111111, #1a1a1a backgrounds
- Neon red accent: #e60026 / #ff0040
- White text
- Framer Motion animations
- Fully responsive (mobile, tablet, desktop)
