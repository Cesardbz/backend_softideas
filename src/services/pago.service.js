

const licenciaService = require("./licencia.service");

exports.procesarPago = async (pago) => {
  const { cliente_id, producto_id, venta_id } = pago;

  // aquí validas o actualizas el pago en BD...

  if (pago.estado === "completado") {
    await licenciaService.generarLicencia(
      cliente_id,
      producto_id,
      venta_id
    );
  }
};