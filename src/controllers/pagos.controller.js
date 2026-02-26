
const pagoService = require("../services/pago.service");

exports.confirmarPago = async (req, res) => {
  try {
    const pago = req.body;

    await pagoService.procesarPago(pago);

    res.json({ msg: "Pago procesado" });

  } catch (err) {
    res.status(500).json({ msg: "Error en pago" });
  }
};