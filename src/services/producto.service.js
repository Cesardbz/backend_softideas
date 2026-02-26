const pool = require("../config/db");

exports.createProducto = async (data) => {
  const { nombre, tipo, precio_venta } = data;

  const result = await pool.query(
    `INSERT INTO productos (nombre, tipo, precio_venta)
     VALUES ($1,$2,$3) RETURNING *`,
    [nombre, tipo, precio_venta]
  );

  return result.rows[0];
};