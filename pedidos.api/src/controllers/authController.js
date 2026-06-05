const jwt = require("jsonwebtoken");
const db = require("../database/db");

const login = async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const [rows] = await db.query(
      "SELECT * FROM administradores WHERE usuario = ?",
      [usuario],
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Usuario no encontrado" });
    }

    const admin = rows[0];

    if (password !== admin.password) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    const jwt = require("jsonwebtoken");
    const token = jwt.sign(
      { id: admin.id, usuario: admin.usuario },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.json({ mensaje: "Login exitoso", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

module.exports = { login };
