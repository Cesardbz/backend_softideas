const pool = require("../config/db");
const crypto = require("crypto");

exports.generarLicencia = async (cliente_id, producto_id, venta_id) => {
  const clave = crypto.randomBytes(16).toString("hex");

  const expiracion = new Date();
  expiracion.setMonth(expiracion.getMonth() + 1);

  const result = await pool.query(
    `INSERT INTO licencias
    (cliente_id, producto_id, venta_id, clave, fecha_activacion, fecha_expiracion)
    VALUES ($1,$2,$3,$4,NOW(),$5)
    RETURNING *`,
    [cliente_id, producto_id, venta_id, clave, expiracion]
  );

  return result.rows[0];
};