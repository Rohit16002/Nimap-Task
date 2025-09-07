const pool = require("../models/db");

exports.getAll = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const size = Math.min(Math.max(parseInt(req.query.size) || 10, 1), 100);
    const offset = (page - 1) * size;

    const listQuery = `
      SELECT p.id AS "productId", p.name AS "productName",
             c.id AS "categoryId", c.name AS "categoryName"
      FROM products p
      JOIN categories c ON c.id = p.category_id
      ORDER BY p.id
      LIMIT $1 OFFSET $2
    `;

    const countQuery = `SELECT COUNT(*)::int AS total FROM products`;

    const [listRes, countRes] = await Promise.all([
      pool.query(listQuery, [size, offset]),
      pool.query(countQuery)
    ]);

    res.json({
      data: listRes.rows,
      page,
      size,
      total: countRes.rows[0].total,
      totalPages: Math.ceil(countRes.rows[0].total / size)
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const { name, categoryId } = req.body;
    if (!name || !categoryId) return res.status(400).json({ error: "name and categoryId are required" });
    const insert = await pool.query(
      "INSERT INTO products(name, category_id) VALUES($1,$2) RETURNING id, name, category_id",
      [name, categoryId]);
    res.status(201).json(insert.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, categoryId } = req.body;
    const upd = await pool.query(
      "UPDATE products SET name = $1, category_id = $2 WHERE id=$3 RETURNING id, name, category_id",
      [name, categoryId, id]);
    if (!upd.rows.length) return res.status(404).json({ error: "Not found" });
    res.json(upd.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM products WHERE id=$1", [id]);
    res.json({ message: "Product deleted" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
