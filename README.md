# PJ.Evo Technologies Web Application

Full-stack web application for **PJ.Evo Technologies** (Alaba International Market, Lagos), focused on premium gadget sales and repair operations.

Motto: **Black Excellence**

Address: **Shop 41 Corner Stone Plaza, Electronic Market, Alaba International Market, Ojo, Lagos**  
Phone: **08144401149**, **08052520580**

## Project Overview

This project is structured as a monorepo with:

- `client` → React 18 + Vite SPA with Tailwind, Framer Motion, React Query, React Hook Form + Zod
- `server` → Node.js + Express API with MongoDB (Mongoose), JWT auth, Cloudinary upload, Nodemailer, validation middleware

Core features included:

- Public storefront (`/`, `/products`, `/products/:slug`)
- Cart + checkout flow
- Repair booking, tracking, and print-friendly receipt
- Contact form and notifications
- Protected admin panel for products, orders, repairs, messages, dashboard stats/charts
- PWA-ready manifest + basic service worker

## Tech Stack

### Frontend

- React 18 + Vite
- React Router v6
- TailwindCSS
- Framer Motion
- Axios
- TanStack Query
- React Hook Form + Zod
- React Helmet Async
- Recharts

### Backend

- Node.js + Express
- MongoDB + Mongoose
- Firebase Admin initialization hook (optional extension)
- JWT + bcryptjs
- Multer + Cloudinary
- Nodemailer
- express-validator
- CORS, Helmet, Morgan
- dotenv

## Folder Structure

```text
pjevo-app/
  client/
    public/
    src/
      api/
      components/
      context/
      pages/
      utils/
  server/
    config/
    middleware/
    models/
    routes/
    utils/
    seed.js
    index.js
  package.json
  README.md
```

## Setup Instructions

1. Install dependencies

```bash
cd pjevo-app
npm install
npm install --prefix client
npm install --prefix server
```

2. Configure environment variables

- Copy `server/.env.example` to `server/.env` and fill credentials
- Copy `client/.env.example` to `client/.env`

3. Start development (client + server concurrently)

```bash
npm run dev
```

4. Seed initial admin and product data

```bash
npm run seed
```

5. Build frontend for production

```bash
npm run build
```

## Environment Variable Guide

### `server/.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/pjevo
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Optional Firebase extension:

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

### `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_COMPANY_PHONE_1=08144401149
VITE_COMPANY_PHONE_2=08052520580
VITE_COMPANY_ADDRESS=Shop 41 Corner Stone Plaza, Alaba International Market, Ojo, Lagos
VITE_WHATSAPP=2348144401149
```

## API Documentation Summary

### Auth

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Products

- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/:slug`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/products/:id/reviews`

### Repairs

- `POST /api/repairs`
- `GET /api/repairs/track/:code`
- `GET /api/repairs` (admin)
- `GET /api/repairs/:id` (admin)
- `PUT /api/repairs/:id` (admin)

### Orders

- `POST /api/orders`
- `GET /api/orders` (admin)
- `GET /api/orders/:id` (admin)
- `PUT /api/orders/:id` (admin)

### Contact

- `POST /api/contact`
- `GET /api/contact` (admin)
- `PATCH /api/contact/:id/read` (admin)

### Upload

- `POST /api/upload` (admin, Cloudinary required)
- `DELETE /api/upload/:publicId` (admin)

### Dashboard

- `GET /api/dashboard/stats` (admin)
- `GET /api/dashboard/recent` (admin)

## Default Seed Admin

- Email: `admin@pjevo.com`
- Password: `Admin@1234`
- Role: `superadmin`
