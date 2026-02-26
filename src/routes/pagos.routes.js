const router = require("express").Router();
const controller = require("../controllers/pagos.controller");

router.get("/", controller.getPagos);

module.exports = router;