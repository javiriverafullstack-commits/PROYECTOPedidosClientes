const db = require("../database/db");

const obtenerPedidos = async () => {
  const [rows] = await db.query("SELECT * FROM pedidos");
  return rows;
};

const obtenerPedidoPorId = async (id) => {
  const [rows] = await db.query("SELECT * FROM pedidos WHERE id = ?", [id]);

  return rows[0];
};

const crearPedido = async (cliente, producto, cantidad) => {
  const [result] = await db.query(
    "INSERT INTO pedidos (cliente, producto, cantidad) VALUES (?, ?, ?)",
    [cliente, producto, cantidad],
  );

  return result;
};

const actualizarPedido = async (id, cliente, producto, cantidad, estado) => {
  const [result] = await db.query(
    "UPDATE pedidos SET cliente = ?, producto = ?, cantidad = ?, estado = ? WHERE id = ?",
    [cliente, producto, cantidad, estado, id],
  );

  return result;
};

const eliminarPedido = async (id) => {
  const [result] = await db.query("DELETE FROM pedidos WHERE id = ?", [id]);

  return result;
};

module.exports = {
  obtenerPedidos,
  obtenerPedidoPorId,
  crearPedido,
  actualizarPedido,
  eliminarPedido,
};
