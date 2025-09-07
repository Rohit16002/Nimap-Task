const pool = require("../models/db");

exports.getAll = async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT id, name FROM categories ORDER BY id ASC");
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "name is required" });
    const { rows } = await pool.query(
      "INSERT INTO categories(name) VALUES($1) RETURNING id, name", [name]);
    res.status(201).json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const { rows } = await pool.query(
      "UPDATE categories SET name=$1 WHERE id=$2 RETURNING id, name", [name, id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM categories WHERE id=$1", [id]);
    res.json({ message: "Category deleted" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
