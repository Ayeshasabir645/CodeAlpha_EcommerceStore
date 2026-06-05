# CodeAlpha_EcommerceStore

A full-stack e-commerce web application built for the CodeAlpha internship.

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + React Router + Vite    |
| Backend   | Node.js + Express.js              |
| Database  | PostgreSQL                        |
| Auth      | JWT + bcrypt                      |
| Hosting   | Render (backend) + Netlify (frontend) |

## Features

- Product listing with search, category filter, and sort
- Product detail page with quantity selector
- Shopping cart (persisted in localStorage)
- User registration and login (JWT auth)
- Protected checkout flow
- Order processing with stock management (DB transaction)
- Order history and order detail pages
- Skeleton loading states
- Fully responsive layout

## Project Structure

```
CodeAlpha_EcommerceStore/
├── client/                  ← React frontend (Vite)
│   ├── src/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── ProductListing.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Orders.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── server/                  ← Express backend
    ├── routes/
    │   ├── auth.js
    │   ├── products.js
    │   ├── cart.js
    │   └── orders.js
    ├── middleware/
    │   └── auth.js
    ├── db/
    │   ├── pool.js
    │   └── schema.sql
    ├── index.js
    ├── .env.example
    └── package.json
```

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/CodeAlpha_EcommerceStore.git
cd CodeAlpha_EcommerceStore
```

### 2. Set up PostgreSQL
```bash
# Create the database
psql -U postgres -c "CREATE DATABASE ecommerce_db;"

# Run the schema (creates tables + seeds 8 products)
psql -U postgres -d ecommerce_db -f server/db/schema.sql
```

### 3. Configure server environment
```bash
cd server
cp .env.example .env
# Edit .env: set DATABASE_URL and JWT_SECRET
npm install
npm run dev        # starts on port 5000
```

### 4. Start the frontend
```bash
cd client
npm install
npm run dev        # starts on port 5173
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint               | Auth | Description           |
|--------|------------------------|------|-----------------------|
| POST   | /api/auth/register     | —    | Register new user     |
| POST   | /api/auth/login        | —    | Login, returns JWT    |
| GET    | /api/auth/me           | JWT  | Get current user      |
| GET    | /api/products          | —    | List all products     |
| GET    | /api/products/:id      | —    | Single product        |
| POST   | /api/cart/validate     | JWT  | Validate cart stock   |
| POST   | /api/orders/checkout   | JWT  | Place order           |
| GET    | /api/orders            | JWT  | User's order history  |
| GET    | /api/orders/:id        | JWT  | Single order detail   |

## Deployment

### Backend → Render
1. Push to GitHub
2. New Web Service on render.com → connect repo → root dir: `server`
3. Build command: `npm install`
4. Start command: `node index.js`
5. Add environment variables (DATABASE_URL, JWT_SECRET, CLIENT_URL, NODE_ENV=production)

### Frontend → Netlify
1. New site from Git → root dir: `client`
2. Build command: `npm run build`
3. Publish dir: `dist`
4. Add env var: `VITE_API_URL=https://your-render-app.onrender.com`

---
Built by [Ayesha Sabir] — CodeAlpha Full Stack Internship
