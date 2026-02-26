require("dotenv").config();
require("./jobs/suscripciones.job");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// rutas
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/productos", require("./routes/productos.routes"));
app.use("/api/clientes", require("./routes/clientes.routes"));
app.use("/api/pagos", require("./routes/pagos.routes"));
app.use(require("./middleware/errorHandler"));

app.listen(process.env.PORT, () => {
  console.log("Servidor corriendo en puerto " + process.env.PORT);
});