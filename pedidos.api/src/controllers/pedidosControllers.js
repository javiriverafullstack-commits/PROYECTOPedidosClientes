/*const pedidos = [];
let idActual = 1;

const obtenerPedidos = (req, res) => {
    res.json(pedidos);
};

const crearPedido = (req, res) => {

    const { cliente, producto, cantidad } = req.body;

    const nuevoPedido = {
        id: idActual++,
        cliente,
        producto,
        cantidad
    };

    pedidos.push(nuevoPedido);

    res.status(201).json({
        mensaje: "Pedido creado correctamente",
        pedido: nuevoPedido
    });

};


const obtenerPedidoPorId = (req, res) => {

    const id = parseInt(req.params.id);

    const pedido = pedidos.find(p => p.id === id);

    if (!pedido) {
        return res.status(404).json({
            mensaje: "Pedido no encontrado"
        });
    }

    res.json(pedido);
};

const actualizarPedido = (req, res) => {

    const id = parseInt(req.params.id);

    const { cliente, producto, cantidad } = req.body;

    const pedido = pedidos.find(p => p.id === id);

    if (!pedido) {
        return res.status(404).json({
            mensaje: "Pedido no encontrado"
        });
    }

    pedido.cliente = cliente;
    pedido.producto = producto;
    pedido.cantidad = cantidad;

    res.json({
        mensaje: "Pedido actualizado correctamente",
        pedido
    });

};

const eliminarPedido = (req, res) => {

    const id = parseInt(req.params.id);

    const index = pedidos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            mensaje: "Pedido no encontrado"
        });
    }

    pedidos.splice(index, 1);

    res.json({
        mensaje: "Pedido eliminado correctamente"
    });

};

module.exports = {
    obtenerPedidos,
    crearPedido ,
    obtenerPedidoPorId,
    actualizarPedido,
    eliminarPedido
};*/

const pedidosModel = require("../models/pedidosModel");
const obtenerPedidos = async (req, res) => {
  try {
    const pedidos = await pedidosModel.obtenerPedidos();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error del servidor",
    });
  }
};

const obtenerPedidoPorId = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const pedido = await pedidosModel.obtenerPedidoPorId(id);

    if (!pedido) {
      return res.status(404).json({
        mensaje: "Pedido no encontrado",
      });
    }

    res.json(pedido);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error del servidor",
    });
  }
};

const crearPedido = async (req, res) => {
  try {
    const { cliente, producto, cantidad } = req.body;

    const result = await pedidosModel.crearPedido(cliente, producto, cantidad);

    res.status(201).json({
      mensaje: "Pedido creado correctamente",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message, stack: error.stack });
  }
};

const actualizarPedido = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const { cliente, producto, cantidad, estado } = req.body;

    const result = await pedidosModel.actualizarPedido(
      id,
      cliente,
      producto,
      cantidad,
      estado,
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Pedido no encontrado",
      });
    }

    res.json({
      mensaje: "Pedido actualizado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error del servidor",
    });
  }
};

const eliminarPedido = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const result = await pedidosModel.eliminarPedido(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Pedido no encontrado",
      });
    }

    res.json({
      mensaje: "Pedido eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error del servidor",
    });
  }
};

module.exports = {
  obtenerPedidos,
  obtenerPedidoPorId,
  crearPedido,
  actualizarPedido,
  eliminarPedido,
};
