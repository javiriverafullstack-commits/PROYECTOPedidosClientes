const express = require("express");

const router = express.Router();

const pedidosController = require("../controllers/pedidosControllers");
const validarPedido = require("../middlewares/validarPedidos");
const validarId = require("../middlewares/validar.id");
const validarEstado = require("../middlewares/validarEstado");
const authController = require("../controllers/authController");
const verificarToken = require("../middlewares/authMiddleware");

router.post("/login", authController.login);

router.get("/", verificarToken, pedidosController.obtenerPedidos);

router.post("/", validarPedido, pedidosController.crearPedido);

router.get("/:id", validarId, pedidosController.obtenerPedidoPorId);

router.put(
  "/:id",
  validarId,
  validarEstado,
  pedidosController.actualizarPedido,
);

router.delete("/:id", validarId, pedidosController.eliminarPedido);

module.exports = router;
