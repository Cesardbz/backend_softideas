const cron = require("node-cron");
const pool = require("../config/db");

cron.schedule("0 0 * * *", async () => {
  console.log("🕒 Cron de suscripciones iniciado");
  try {
    await pool.query(`
      UPDATE suscripciones
      SET estado='vencido'
      WHERE fecha_fin < CURRENT_DATE
    `);

    console.log("✔ Suscripciones vencidas actualizadas");
  } catch (error) {
    console.error("❌ Error en cron:", error);
  }
});