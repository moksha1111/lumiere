# Lumière — MERN cosmetics e-commerce (rose-gold luxury)

> Full-stack cosmetics store with a luxury rose-gold aesthetic, JWT auth, cart, and admin dashboard.

**[Live demo →](https://lumiere-k27c.onrender.com/)**

![preview](client/docs/preview.png)

## What it does

End-to-end cosmetics store: hero, curated collections, product detail with shade/finish selection, cart, checkout, and order history. Admin dashboard handles product and order management.

## Stack

- **Client:** React 18, Vite, Tailwind CSS v3, Axios, React Router
- **Server:** Node, Express, MongoDB (Mongoose), JWT, bcrypt

## Highlights

- Custom rose-gold + cream luxury palette and serif display typography
- Full auth, cart, checkout, and admin CRUD flows
- Product detail with variant selection and image gallery
- Image-upload pipeline for product photography

## Run locally

```bash
# 1. Backend
cd server
npm install
npm run dev          # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev          # http://localhost:5192
```

Set `MONGO_URI` and `JWT_SECRET` in `server/.env` first.
