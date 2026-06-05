const router = require("express").Router();
const pool   = require("../db/pool");
const auth   = require("../middleware/auth");

// POST /api/orders/checkout
router.post("/checkout", auth, async (req, res) => {
  const { items } = req.body; // [{ product_id, quantity, price }]
  if (!items || !items.length) return res.status(400).json({ error: "Cart is empty" });

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Verify stock and calculate total
    let total = 0;
    for (const item of items) {
      const r = await client.query("SELECT stock, price FROM products WHERE id=$1 FOR UPDATE", [item.product_id]);
      if (!r.rows.length) throw new Error(`Product ${item.product_id} not found`);
      if (r.rows[0].stock < item.quantity) throw new Error(`Insufficient stock for product ${item.product_id}`);
      total += r.rows[0].price * item.quantity;
    }

    // Create order
    const orderResult = await client.query(
      "INSERT INTO orders (user_id, total, status) VALUES ($1,$2,'pending') RETURNING id",
      [req.user.id, total.toFixed(2)]
    );
    const orderId = orderResult.rows[0].id;

    // Insert order items + decrement stock
    for (const item of items) {
      const r = await client.query("SELECT price FROM products WHERE id=$1", [item.product_id]);
      await client.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4)",
        [orderId, item.product_id, item.quantity, r.rows[0].price]
      );
      await client.query(
        "UPDATE products SET stock = stock - $1 WHERE id=$2",
        [item.quantity, item.product_id]
      );
    }

    await client.query("COMMIT");
    res.status(201).json({ orderId, total: total.toFixed(2), status: "pending" });
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
});

// GET /api/orders  — user's order history
router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.id, o.total, o.status, o.created_at,
              json_agg(json_build_object(
                'product_id', oi.product_id,
                'name', p.name,
                'quantity', oi.quantity,
                'price', oi.price
              )) AS items
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN products p ON p.id = oi.product_id
       WHERE o.user_id=$1
       GROUP BY o.id ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id  — single order
router.get("/:id", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*, json_agg(json_build_object(
         'product_id', oi.product_id, 'name', p.name,
         'quantity', oi.quantity, 'price', oi.price, 'image_url', p.image_url
       )) AS items
       FROM orders o
       JOIN order_items oi ON oi.order_id=o.id
       JOIN products p ON p.id=oi.product_id
       WHERE o.id=$1 AND o.user_id=$2 GROUP BY o.id`,
      [req.params.id, req.user.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: "Order not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
