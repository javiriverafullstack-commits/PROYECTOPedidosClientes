const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

app.use(express.json());

const logger = require("./middlewares/logger");
app.use(logger);

const pedidosRoutes = require("./routes/pedidosRoutes");

app.use("/pedidos", pedidosRoutes);

app.get("/", (req, res) => {
  res.send("API de pedidos funcionando");
});

module.exports = app;
