const jwt = require("jsonwebtoken");

const verificarToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "No se proporcionó un token" });
  }

  try {
    const tokenLimpio = token.split(" ")[1] || token;

    const verificado = jwt.verify(tokenLimpio, process.env.JWT_SECRET);
    req.user = verificado;
    next(); //
  } catch (error) {
    res.status(401).json({ message: "Token no válido o expirado" });
  }
};

module.exports = verificarToken;
