const router = require("express").Router();

const controller = require("../controllers/productos.controller");
const validate = require("../middleware/validate");
const { productoSchema } = require("../validators/producto.validator");

// GET productos
router.get("/", controller.getProductos);

// POST crear producto (con validación)
router.post("/", validate(productoSchema), controller.createProducto);

module.exports = router;