const pool = require("../config/db");

exports.log = async (usuario_id, accion, ip) => {
  await pool.query(
    "INSERT INTO logs (usuario_id, accion, ip) VALUES ($1,$2,$3)",
    [usuario_id, accion, ip]
  );
};