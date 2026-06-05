-- Run this file once to set up your database
-- psql -U postgres -d ecommerce_db -f schema.sql

CREATE DATABASE IF NOT EXISTS ecommerce_db;

CREATE TABLE IF NOT EXISTS users (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     VARCHAR(150) UNIQUE NOT NULL,
  password  VARCHAR(255) NOT NULL,
  role      VARCHAR(20) DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL,
  stock       INTEGER DEFAULT 0,
  category    VARCHAR(100),
  image_url   VARCHAR(500),
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  total       DECIMAL(10,2) NOT NULL,
  status      VARCHAR(50) DEFAULT 'pending',
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id  INTEGER REFERENCES products(id),
  quantity    INTEGER NOT NULL,
  price       DECIMAL(10,2) NOT NULL
);

-- Seed products
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Wireless Noise-Cancelling Headphones', 'Premium over-ear headphones with 30hr battery life.', 79.99, 12, 'Electronics', 'https://placehold.co/400x300/1a1a2e/ffffff?text=Headphones'),
('Leather Minimalist Wallet', 'Slim genuine leather bifold wallet, holds 8 cards.', 34.99, 30, 'Accessories', 'https://placehold.co/400x300/16213e/ffffff?text=Wallet'),
('Stainless Steel Water Bottle', 'Double-walled 750ml insulated bottle.', 24.99, 45, 'Kitchen', 'https://placehold.co/400x300/0f3460/ffffff?text=Bottle'),
('Mechanical Keyboard TKL', 'Tenkeyless with red linear switches, RGB backlight.', 129.99, 8, 'Electronics', 'https://placehold.co/400x300/533483/ffffff?text=Keyboard'),
('Linen Button-Down Shirt', 'Breathable 100% linen, relaxed fit.', 49.99, 20, 'Clothing', 'https://placehold.co/400x300/2b2d42/ffffff?text=Shirt'),
('Ceramic Pour-Over Coffee Set', 'Hand-thrown ceramic dripper + matching mug.', 59.99, 15, 'Kitchen', 'https://placehold.co/400x300/3d5a80/ffffff?text=Coffee+Set'),
('Running Shoes Ultralight', 'Responsive foam sole, breathable mesh upper.', 89.99, 22, 'Clothing', 'https://placehold.co/400x300/293241/ffffff?text=Shoes'),
('Portable Bluetooth Speaker', 'IP67 waterproof, 12hr playtime, 360 sound.', 54.99, 18, 'Electronics', 'https://placehold.co/400x300/1b4332/ffffff?text=Speaker')
ON CONFLICT DO NOTHING;
