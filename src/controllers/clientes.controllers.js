const pool = require("../config/db");

exports.getClientes = async (req, res) => {
  const result = await pool.query("SELECT * FROM clientes");
  res.json(result.rows);
};