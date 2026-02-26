const router = require("express").Router();
const controller = require("../controllers/clientes.controller");

router.get("/", controller.getClientes);

module.exports = router;