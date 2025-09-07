-- Run this once to create tables
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT
);

-- Sample data
INSERT INTO categories (name) VALUES ('Dairy'), ('Bakery'), ('Beverages')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (name, category_id)
SELECT x.name, x.category_id FROM (VALUES
  ('Milk 500ml', 1), ('Milk 1L', 1), ('Curd 200g', 1),
  ('Bread', 2), ('Bun', 2), ('Cake slice', 2),
  ('Soda 250ml', 3), ('Juice 1L', 3), ('Tea Pack', 3)
) AS x(name, category_id)
ON CONFLICT DO NOTHING;
