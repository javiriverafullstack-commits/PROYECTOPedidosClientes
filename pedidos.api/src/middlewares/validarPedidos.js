//middle ware para validacion de datos de un nuevo pedido
const validarPedido = (req, res, next) => {
  console.log(req.body);

  const { cliente, producto, cantidad } = req.body;

  if (!cliente || !producto || !cantidad) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios",
    });
  }

  if (typeof cantidad !== "number") {
    return res.status(400).json({
      mensaje: "La cantidad debe ser un número",
    });
  }

  next();
};

module.exports = validarPedido;
