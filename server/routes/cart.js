const router = require("express").Router();
const pool   = require("../db/pool");
const auth   = require("../middleware/auth");

// Cart is managed client-side in localStorage/Context.
// These endpoints are for server-side cart validation (stock check).

// POST /api/cart/validate  — verify stock before checkout
router.post("/validate", auth, async (req, res) => {
  const { items } = req.body; // [{ product_id, quantity }]
  if (!items || !items.length) return res.status(400).json({ error: "Cart is empty" });

  try {
    const issues = [];
    for (const item of items) {
      const r = await pool.query("SELECT id, name, stock, price FROM products WHERE id=$1", [item.product_id]);
      if (!r.rows.length) { issues.push(`Product ${item.product_id} not found`); continue; }
      const p = r.rows[0];
      if (p.stock < item.quantity) issues.push(`${p.name}: only ${p.stock} in stock`);
    }
    if (issues.length) return res.status(409).json({ error: issues.join("; ") });
    res.json({ valid: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
