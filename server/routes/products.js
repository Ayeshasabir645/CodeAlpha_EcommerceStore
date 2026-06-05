const router = require("express").Router();
const pool   = require("../db/pool");

// GET /api/products  — list all (with optional ?category=&search=)
router.get("/", async (req, res) => {
  const { category, search } = req.query;
  let query  = "SELECT * FROM products WHERE 1=1";
  const vals = [];

  if (category) { vals.push(category); query += ` AND category=$${vals.length}`; }
  if (search)   { vals.push(`%${search}%`); query += ` AND name ILIKE $${vals.length}`; }

  query += " ORDER BY id ASC";
  try {
    const result = await pool.query(query, vals);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/:id  — single product
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products WHERE id=$1", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Product not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
