const { z } = require("zod");

const productoSchema = z.object({
  nombre: z.string().min(3),
  tipo: z.enum(["venta", "alquiler", "suscripcion"]),
  precio_venta: z.number().nonnegative().optional(),
  precio_alquiler: z.number().nonnegative().optional(),
});

module.exports = { productoSchema };