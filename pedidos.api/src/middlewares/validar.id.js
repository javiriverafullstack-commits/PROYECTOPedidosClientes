
// middleware validar que id sea un numero 
const validarId = (req, res, next) => {

    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            mensaje: "El id debe ser un número"
        });
    }

    next();
};

module.exports = validarId;