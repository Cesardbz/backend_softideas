const pool = require("../config/db");

exports.getProductos = async (req, res) => {
  const result = await pool.query("SELECT * FROM productos");
  res.json(result.rows);
};

exports.createProducto = async (req, res) => {
  const { nombre, tipo, precio_venta } = req.body;

  const result = await pool.query(
    `INSERT INTO productos (nombre, tipo, precio_venta)
     VALUES ($1,$2,$3) RETURNING *`,
    [nombre, tipo, precio_venta]
  );

  res.json(result.rows[0]);
};