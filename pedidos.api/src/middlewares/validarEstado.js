const validarEstado = (req, res, next) => {
  const estadosValidos = [
    "Pendiente",
    "En preparación",
    "Entregado",
    "Cancelado",
  ];

  const { estado } = req.body;

  if (estado && !estadosValidos.includes(estado)) {
    return res.status(400).json({
      error: "Estado no válido",
      mensaje: `Los estados permitidos son: ${estadosValidos.join(", ")}`,
    });
  }

  next();
};

module.exports = validarEstado;
