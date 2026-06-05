//middleware para ver las peticiones que llegan al servidor

const logger = (req, res, next) => {

    console.log(`${req.method} ${req.url}`);

    next();
};

module.exports = logger;